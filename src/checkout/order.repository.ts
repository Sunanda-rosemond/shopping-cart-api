import { Injectable } from '@nestjs/common';
import { Order } from './order.model';
import { randomUUID } from 'crypto';

@Injectable()
export class OrderRepository {
  private orders: Order[] = [];

  create(order: Omit<Order, 'id' | 'createdAt'>): Order {
    const newOrder: Order = {
      id: randomUUID(),
      createdAt: Date.now(),
      ...order,
    };

    this.orders.push(newOrder);
    return newOrder;
  }

  findAll(): Order[] {
    return this.orders;
  }
}
