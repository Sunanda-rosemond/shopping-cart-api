import { Test, TestingModule } from '@nestjs/testing';
import { CartExpiryService } from './cart-expiry.service';
import { CartService } from './cart.service';
import { CartRepository } from './cart.repository';
import { InventoryService } from '../inventory/inventory.service';
import { InventoryRepository } from '../inventory/inventory.repository';

describe('CartExpiryService', () => {
  let service: CartExpiryService;
  let cartService: CartService;
  let cartRepo: CartRepository;
  let inventoryService: InventoryService;
  let inventoryRepo: InventoryRepository;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CartExpiryService,
        CartService,
        InventoryService,
        CartRepository,
        InventoryRepository,
      ],
    }).compile();

    service = module.get(CartExpiryService);
    cartService = module.get(CartService);
    inventoryService = module.get(InventoryService);
    cartRepo = module.get(CartRepository);
    inventoryRepo = module.get(InventoryRepository);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should expire cart and release stock', () => {
    const cart = cartService.createCart();

    inventoryService.createStock('p1', 5);
    cartService.addItem(cart.id, 'p1', 2);

    cart.lastUpdated = Date.now() - 3 * 60 * 1000;

    service.handleCartExpiry();

    expect(cart.status).toBe('EXPIRED');
    expect(inventoryService.getStock('p1')!.reserved).toBe(0);
    expect(cartService.getCart(cart.id).status).toBe('EXPIRED');
  });
});
