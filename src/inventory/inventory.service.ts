import { Injectable } from '@nestjs/common';
import { InventoryRepository } from './inventory.repository';

@Injectable()
export class InventoryService {
  constructor(private repo: InventoryRepository) {}

  createStock(productId: string, quantity: number) {
    return this.repo.create(productId, quantity);
  }

  getStock(productId: string) {
    return this.repo.findByProductId(productId);
  }

  reserve(productId: string, quantity: number) {
    const item = this.repo.findByProductId(productId);
    if (!item) throw new Error('Inventory not found');

    if (item.available - item.reserved < quantity) {
      throw new Error('INSUFFICIENT_STOCK');
    }
    item.reserved += quantity;
    return item;
  }

  release(productId: string, quantity: number) {
    const item = this.repo.findByProductId(productId);
    if (!item) throw new Error('Inventory not found');

    item.reserved -= quantity;
    if (item.reserved < 0) item.reserved = 0;
    item.available += quantity;
    return item;
  }

  commit(productId: string, quantity: number) {
    const item = this.repo.findByProductId(productId);
    if (!item) throw new Error('Inventory not found');

    item.available -= quantity;
    item.reserved -= quantity;
    if (item.reserved < 0) item.reserved = 0;
    return item;
  }
  updateStock(productId: string, quantity: number) {
    const item = this.repo.findByProductId(productId);
    if (!item) throw new Error('Inventory not found');
    if (quantity < item.reserved) {
      throw new Error('CANNOT_SET_STOCK_BELOW_RESERVED');
    }
    item.available = quantity;
    return item;
  }
}
