import { Injectable } from '@nestjs/common';
import { DiscountRepository } from './discount.repository';
import { DiscountEngine } from './engine/discount-engine';
import { CreateDiscountDto } from './dto/create-discount.dto';
import { UpdateDiscountDto } from './dto/update-discount.dto';
import { Discount } from './discount.model';

@Injectable()
export class DiscountService {
  private engine = new DiscountEngine();

  constructor(private repo: DiscountRepository) {}

  create(dto: CreateDiscountDto): Discount {
    const discount: Discount = {
      id: crypto.randomUUID(),
      name: dto.name,
      type: dto.type,
      value: dto.value,
      minSpend: dto.minSpend,
      productId: dto.productId,
      active: true,
    };

    return this.repo.create(discount);
  }
  findAll() {
    return this.repo.findAll();
  }

  findOne(id: string) {
    const discount = this.repo.findById(id);
    if (!discount) throw new Error('Discount not found');
    return discount;
  }

  update(id: string, dto: UpdateDiscountDto) {
    return this.repo.update(id, dto);
  }

  getDiscountAmount(cart: any): number {
    const discounts = this.repo.findActive();
    return this.engine.calculate(cart, discounts);
  }
}
