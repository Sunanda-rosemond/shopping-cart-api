import { Test, TestingModule } from '@nestjs/testing';
import { CheckoutController } from './checkout.controller';
import { CheckoutService } from './checkout.service';
import { CartService } from '../cart/cart.service';
import { InventoryService } from '../inventory/inventory.service';
import { ProductsService } from '../products/products.service';
import { DiscountService } from '../discount/discount.service';
import { OrderRepository } from './order.repository';
import { CartRepository } from '../cart/cart.repository';
import { InventoryRepository } from '../inventory/inventory.repository';
import { DiscountRepository } from '../discount/discount.repository';
import { ProductRepository } from '../products/product.repository';

describe('CheckoutController', () => {
  let controller: CheckoutController;

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      controllers: [CheckoutController],
      providers: [
        CheckoutService,
        CartService,
        InventoryService,
        ProductsService,
        DiscountService,
        OrderRepository,
        CartRepository,
        InventoryRepository,
        ProductRepository,
        DiscountRepository,
      ],
    }).compile();
    controller = module.get<CheckoutController>(CheckoutController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
