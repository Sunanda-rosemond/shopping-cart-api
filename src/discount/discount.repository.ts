import { Injectable } from '@nestjs/common';
import { Discount } from './discount.model';
import { randomUUID } from 'crypto';

@Injectable()
export class DiscountRepository {
  private discounts: Discount[] = [];

  create(discount: Omit<Discount, 'id'>): Discount {
    const newDiscount = { id: randomUUID(), ...discount };
    this.discounts.push(newDiscount);
    return newDiscount;
  }

  findAll() {
    return this.discounts;
  }

  findById(id: string) {
    return this.discounts.find((d) => d.id === id);
  }

  update(id: string, updates: any) {
    const discount = this.findById(id);
    if (!discount) throw new Error('Discount not found');

    Object.assign(discount, updates);
    return discount;
  }

  findActive(): Discount[] {
    return this.discounts.filter((d) => d.active);
  }
}
