import { Injectable } from '@nestjs/common';
import { CartService } from '../cart/cart.service';
import { InventoryService } from '../inventory/inventory.service';
import { ProductsService } from '../products/products.service';
import { DiscountService } from '../discount/discount.service';
import { OrderRepository } from './order.repository';

type StockFailure = {
  productId: string;
  available: number;
  requested: number;
};

@Injectable()
export class CheckoutService {
  constructor(
    private cartService: CartService,
    private inventoryService: InventoryService,
    private productService: ProductsService,
    private discountService: DiscountService,
    private orderRepo: OrderRepository,
  ) {}

  checkout(cartId: string) {
    const cart = this.cartService.getCart(cartId);

    // 1️⃣ Validate stock again (CRITICAL)
    const failures: StockFailure[] = [];

    for (const item of cart.items) {
      const stock = this.inventoryService.getStock(item.productId);

      if (!stock || stock.available < item.quantity) {
        failures.push({
          productId: item.productId,
          available: stock ? stock.available : 0,
          requested: item.quantity,
        });
      }
    }

    if (failures.length > 0) {
      throw new Error(
        JSON.stringify({
          error: 'INSUFFICIENT_STOCK',
          details: failures,
        }),
      );
    }

    // 2️⃣ Calculate totals
    let subtotal = 0;

    const orderItems = cart.items.map((item) => {
      const product = this.productService.findOne(item.productId);

      const price = product.price;
      subtotal += price * item.quantity;

      return {
        productId: item.productId,
        quantity: item.quantity,
        price,
      };
    });

    // (Discounts will plug in here later)
    const discount = this.discountService.getDiscountAmount({
      items: orderItems,
    });
    const total = subtotal - discount;

    // 3️⃣ Commit inventory
    for (const item of cart.items) {
      this.inventoryService.commit(item.productId, item.quantity);
    }

    // 4️⃣ Create order
    const order = this.orderRepo.create({
      items: orderItems,
      subtotal,
      discount,
      total,
    });

    // 5️⃣ Mark cart as completed
    cart.status = 'CHECKED_OUT';

    return order;
  }
}
