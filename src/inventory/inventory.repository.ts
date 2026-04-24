import { Injectable } from '@nestjs/common';
import { InventoryItem } from './inventory.model';

@Injectable()
export class InventoryRepository {
  private inventory: InventoryItem[] = [];

  findByProductId(productId: string): InventoryItem | undefined {
    return this.inventory.find((i) => i.productId === productId);
  }

  create(productId: string, quantity: number): InventoryItem {
    const item: InventoryItem = {
      productId,
      available: quantity,
      reserved: 0,
    };

    this.inventory.push(item);
    return item;
  }

  update(productId: string, updates: Partial<InventoryItem>): InventoryItem {
    const item = this.findByProductId(productId);
    if (!item) throw new Error('Inventory not found');

    Object.assign(item, updates);
    return item;
  }
  // Avoid delete() endpoint, because
  // Inventory is tied to a product lifecycle. Therefore deleting inventory arbitrarily can break carts, break checkout and create inconsistent state
}
