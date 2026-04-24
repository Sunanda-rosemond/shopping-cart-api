import { Injectable } from '@nestjs/common';
import { Cart } from './cart.model';
import { randomUUID } from 'crypto';

@Injectable()
export class CartRepository {
  private carts: Cart[] = [];

  create(): Cart {
    const cart: Cart = {
      id: randomUUID(),
      items: [],
      status: 'ACTIVE',
      lastUpdated: Date.now(),
    };

    this.carts.push(cart);
    return cart;
  }

  findById(id: string): Cart | undefined {
    return this.carts.find((cart) => cart.id === id);
  }

  save(cart: Cart): Cart {
    cart.lastUpdated = Date.now();
    return cart;
  }
}
