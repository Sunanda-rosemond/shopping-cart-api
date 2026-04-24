import { IsString, IsNumber, Min, IsOptional, IsIn } from 'class-validator';
import { DiscountType } from '../discount.model';

export class CreateDiscountDto {
  @IsString()
  name!: string;

  @IsIn(['PERCENTAGE', 'THRESHOLD', 'PRODUCT'])
  type!: DiscountType;

  @IsNumber()
  value!: number;

  @IsOptional()
  @IsNumber()
  minSpend?: number;

  @IsOptional()
  @IsString()
  productId?: string;
}
