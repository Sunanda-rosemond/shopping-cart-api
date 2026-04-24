import { Controller, Post, Param } from '@nestjs/common';
import { CheckoutService } from './checkout.service';

@Controller('cart')
export class CheckoutController {
  constructor(private service: CheckoutService) {}

  @Post(':id/checkout')
  checkout(@Param('id') id: string) {
    return this.service.checkout(id);
  }
}
