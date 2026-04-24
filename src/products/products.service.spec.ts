import { Test, TestingModule } from '@nestjs/testing';
import { ProductsService } from './products.service';
import { ProductRepository } from './product.repository';
import { InventoryService } from '../inventory/inventory.service';
import { InventoryRepository } from '../inventory/inventory.repository';

describe('ProductsService', () => {
  let service: ProductsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductsService,
        ProductRepository,
        InventoryService,
        InventoryRepository,
      ],
    }).compile();

    service = module.get<ProductsService>(ProductsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
  // it('should not allow stock below reserved', () => {
  //   InventoryService.createStock('p1', 5);
  //   InventoryService.reserve('p1', 3);

  //   expect(() => {
  //     InventoryService.updateStock('p1', 2);
  //   }).toThrow('CANNOT_SET_STOCK_BELOW_RESERVED');
  // });
});
