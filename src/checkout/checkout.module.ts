import { Module } from '@nestjs/common';
import { CheckoutService } from './checkout.service';
import { CheckoutController } from './checkout.controller';
import { OrderRepository } from './order.repository';
import { CartModule } from '../cart/cart.module';
import { InventoryModule } from '../inventory/inventory.module';
import { ProductsModule } from '../products/products.module';
import { DiscountModule } from 'src/discount/discount.module';

@Module({
  imports: [CartModule, InventoryModule, ProductsModule, DiscountModule],
  providers: [CheckoutService, OrderRepository],
  controllers: [CheckoutController],
})
export class CheckoutModule {}
