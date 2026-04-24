// products/products.service.ts
import { Injectable } from '@nestjs/common';
import { ProductRepository } from './product.repository';
import { InventoryService } from '../inventory/inventory.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { UpdateStockDto } from './dto/update-stock.dto';
@Injectable()
export class ProductsService {
  constructor(
    private productRepo: ProductRepository,
    private inventoryService: InventoryService,
  ) {}

  findAll() {
    return this.productRepo.findAll().map((product) => ({
      ...product,
      stock: this.inventoryService.getStock(product.id),
    }));
  }

  findOne(id: string) {
    const product = this.productRepo.findById(id);
    if (!product) throw new Error('Product not found');

    return {
      ...product,
      stock: this.inventoryService.getStock(id),
    };
  }

  create(dto: CreateProductDto) {
    const product = this.productRepo.create({
      name: dto.name,
      price: dto.price,
    });

    this.inventoryService.createStock(product.id, dto.quantity);

    return product;
  }

  update(id: string, dto: UpdateProductDto) {
    return this.productRepo.update(id, dto);
  }

  updateStock(id: string, dto: UpdateStockDto) {
    return this.inventoryService.updateStock(id, dto.quantity);
  }
}
