import { Injectable } from '@nestjs/common';
import { Product } from './product.model';
import { randomUUID } from 'crypto';

@Injectable()
export class ProductRepository {
  private products: Product[] = [];

  findAll(): Product[] {
    return this.products;
  }

  findById(id: string): Product | undefined {
    return this.products.find((p) => p.id === id);
  }

  create(data: Omit<Product, 'id'>): Product {
    const product = { id: randomUUID(), ...data };
    this.products.push(product);
    return product;
  }

  update(id: string, updates: Partial<Product>): Product {
    const product = this.findById(id);
    if (!product) throw new Error('Product not found');

    Object.assign(product, updates);
    return product;
  }

  delete(id: string): void {
    this.products = this.products.filter((p) => p.id !== id);
  }
}
