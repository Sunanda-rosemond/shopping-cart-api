import { CheckoutService } from '../checkout/checkout.service';
import { CartService } from '../cart/cart.service';
import { InventoryService } from '../inventory/inventory.service';
import { ProductsService } from '../products/products.service';
import { OrderRepository } from '../checkout/order.repository';
import { InventoryRepository } from '../inventory/inventory.repository';
import { CartRepository } from '../cart/cart.repository';
import { ProductRepository } from '../products/product.repository';
import { DiscountService } from '../discount/discount.service';
import { DiscountRepository } from '../discount/discount.repository';

describe('CheckoutService', () => {
  let service: CheckoutService;
  let cartService: CartService;
  let inventoryService: InventoryService;
  let productsService: ProductsService;
  let discountService: DiscountService;
  let inventoryRepo: InventoryRepository;
  let cartRepo: CartRepository;
  let productRepo: ProductRepository;
  let discountRepo: DiscountRepository;

  beforeEach(() => {
    inventoryRepo = new InventoryRepository();
    cartRepo = new CartRepository();
    productRepo = new ProductRepository();
    discountRepo = new DiscountRepository();
    inventoryService = new InventoryService(inventoryRepo);
    productsService = new ProductsService(productRepo, inventoryService);
    cartService = new CartService(cartRepo, inventoryService);
    discountService = new DiscountService(discountRepo);

    service = new CheckoutService(
      cartService,
      inventoryService,
      productsService,
      { getDiscountAmount: () => 0 } as any,
      //discountService,
      new OrderRepository(),
    );
  });

  it('should checkout successfully', () => {
    const product = productsService.create({
      name: 'Item',
      price: 100,
      quantity: 5,
    });

    inventoryService.createStock(product.id, 5);

    const cart = cartService.createCart();

    cartService.addItem(cart.id, product.id, 2);

    const order = service.checkout(cart.id);
    expect(order.total).toBe(200);
    expect(inventoryService.getStock(product.id)!.available).toBe(3);
  });

  it('should fail when stock is insufficient', () => {
    productsService.create({ name: 'Item', price: 100, quantity: 5 });

    inventoryService.createStock('p1', 1);

    const cart = cartService.createCart();
    cartService.addItem(cart.id, 'p1', 1);

    // simulate stock change
    inventoryService.commit('p1', 1);

    expect(() => service.checkout(cart.id)).toThrow();
  });
});
