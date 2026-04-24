// cart/cart-expiry.service.ts

import { Injectable } from '@nestjs/common';
import { Interval } from '@nestjs/schedule';
import { CartService } from './cart.service';
import { InventoryService } from '../inventory/inventory.service';

@Injectable()
export class CartExpiryService {
  private EXPIRY_TIME = 2 * 60 * 1000; // 2 minutes

  constructor(
    private cartService: CartService,
    private inventoryService: InventoryService,
  ) {}

  @Interval(30000) // runs every 30 seconds
  handleCartExpiry() {
    const carts = this.cartService.getAllCarts();

    const now = Date.now();

    carts.forEach((cart) => {
      const isExpired = now - cart.lastUpdated > this.EXPIRY_TIME;

      if (cart.status === 'ACTIVE' && isExpired) {
        // release stock
        cart.items.forEach((item) => {
          this.inventoryService.release(item.productId, item.quantity);
        });

        cart.status = 'EXPIRED';
      }
    });
  }
}
