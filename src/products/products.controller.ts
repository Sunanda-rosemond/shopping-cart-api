import { Controller, Get, Post, Patch, Param, Body } from '@nestjs/common';
import { ProductsService } from './products.service';
import { InventoryService } from '../inventory/inventory.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { UpdateStockDto } from './dto/update-stock.dto';

@Controller()
export class ProductsController {
  constructor(
    private productsService: ProductsService,
    private inventoryService: InventoryService,
  ) {}

  @Get('products')
  getAll() {
    return this.productsService.findAll();
  }

  @Get('products/:id')
  getOne(@Param('id') id: string) {
    return this.productsService.findOne(id);
  }

  // Backoffice APIs
  @Post('admin/products')
  create(@Body() dto: CreateProductDto) {
    return this.productsService.create(dto);
  }

  @Patch('admin/products/:id')
  update(@Param('id') id: string, @Body() dto: UpdateProductDto) {
    return this.productsService.update(id, dto);
  }

  @Patch('admin/products/:id/stock')
  updateStock(@Param('id') id: string, @Body() dto: UpdateStockDto) {
    return this.inventoryService.createStock(id, dto.quantity);
  }
}
