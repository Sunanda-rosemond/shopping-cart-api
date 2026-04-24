import { Controller, Get, Post, Patch, Param, Body } from '@nestjs/common';
import { CreateDiscountDto } from './dto/create-discount.dto';
import { DiscountService } from './discount.service';
import { UpdateDiscountDto } from './dto/update-discount.dto';

@Controller('discount')
export class DiscountController {
  constructor(private discountService: DiscountService) {}

  @Post('admin/discounts')
  create(@Body() dto: CreateDiscountDto) {
    return this.discountService.create(dto);
  }

  @Patch('admin/discounts/:id')
  update(@Param('id') id: string, @Body() dto: UpdateDiscountDto) {
    return this.discountService.update(id, dto);
  }

  @Get('discounts/:id')
  findOne(@Param('id') id: string) {
    return this.discountService.findOne(id);
  }

  @Get('discounts')
  findAll() {
    return this.discountService.findAll();
  }
}
