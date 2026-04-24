import { Injectable } from '@nestjs/common';
import { CartRepository } from './cart.repository';
import { InventoryService } from '../inventory/inventory.service';
import { Cart } from './cart.model';

@Injectable()
export class CartService {
  private carts: Map<string, any> = new Map();
  constructor(
    private repo: CartRepository,
    private inventoryService: InventoryService,
  ) {}

  createCart() {
    const cart = {
      id: crypto.randomUUID(),
      items: [],
      status: 'ACTIVE',
      lastUpdated: Date.now(),
    };
    this.carts.set(cart.id, cart);

    return cart;
  }

  getCart(cartId: string): Cart {
    const cart = this.carts.get(cartId);

    if (!cart) {
      throw new Error('Cart not found');
    }

    return cart;
  }

  addItem(cartId: string, productId: string, quantity: number) {
    const cart = this.getCart(cartId);

    // reserve stock first
    this.inventoryService.reserve(productId, quantity);

    const existing = cart.items.find((i) => i.productId === productId);

    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.items.push({ productId, quantity });
    }
    cart.lastUpdated = Date.now();
    return cart;
  }

  updateItem(cartId: string, productId: string, quantity: number) {
    const cart = this.getCart(cartId);

    const item = cart.items.find((i) => i.productId === productId);
    if (!item) throw new Error('Item not in cart');

    const diff = quantity - item.quantity;

    if (diff > 0) {
      // increase → reserve more
      this.inventoryService.reserve(productId, diff);
    } else if (diff < 0) {
      // decrease → release stock
      this.inventoryService.release(productId, Math.abs(diff));
    }

    item.quantity = quantity;
    cart.lastUpdated = Date.now();
    return cart;
  }

  removeItem(cartId: string, productId: string) {
    const cart = this.getCart(cartId);

    const item = cart.items.find((i) => i.productId === productId);
    if (!item) throw new Error('Item not in cart');

    // release reserved stock
    this.inventoryService.release(productId, item.quantity);

    cart.items = cart.items.filter((i) => i.productId !== productId);
    cart.lastUpdated = Date.now();
    return cart;
  }
  getAllCarts() {
    return Array.from(this.carts.values());
  }

  releaseCart(cartId: string) {
    const cart = this.repo.findById(cartId);

    if (!cart) {
      throw new Error('Cart not found');
    }

    for (const item of cart.items) {
      this.inventoryService.release(item.productId, item.quantity);
    }

    cart.status = 'EXPIRED';
  }
}
