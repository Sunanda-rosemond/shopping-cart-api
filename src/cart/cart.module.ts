import { Module } from '@nestjs/common';
import { CartService } from './cart.service';
import { CartController } from './cart.controller';
import { CartRepository } from './cart.repository';
import { InventoryModule } from '../inventory/inventory.module';
import { CartExpiryService } from './cart-expiry.service';

@Module({
  imports: [InventoryModule],
  providers: [CartService, CartRepository, CartExpiryService],
  controllers: [CartController],
  exports: [CartService],
})
export class CartModule {}
