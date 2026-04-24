import { CartService } from './cart.service';
import { CartRepository } from './cart.repository';
import { InventoryService } from '../inventory/inventory.service';
import { InventoryRepository } from '../inventory/inventory.repository';

describe('CartService', () => {
  let cartService: CartService;
  let cartRepo: CartRepository;
  let inventoryService: InventoryService;
  let inventoryRepo: InventoryRepository;

  beforeEach(() => {
    cartRepo = new CartRepository();
    inventoryRepo = new InventoryRepository();
    inventoryService = new InventoryService(inventoryRepo);
    cartService = new CartService(cartRepo, inventoryService);
  });

  it('should create a cart', () => {
    const cart = cartService.createCart();
    expect(cart).toHaveProperty('id');
    expect(cart.items).toEqual([]);
  });

  it('should add item to cart and reserve stock', () => {
    inventoryService.createStock('p1', 5);

    const cart = cartService.createCart();

    cartService.addItem(cart.id, 'p1', 2);

    const updatedCart = cartService.getCart(cart.id);
    const stock = inventoryService.getStock('p1');

    expect(updatedCart.items.length).toBe(1);
    expect(updatedCart.items[0].quantity).toBe(2);
    expect(stock?.reserved).toBe(2);
    expect(stock?.available).toBe(5);
  });
});
