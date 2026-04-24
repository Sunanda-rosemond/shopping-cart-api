import { Discount } from '../discount.model';
import { PercentageRule } from './rules/percentage.rule';
import { ThresholdRule } from './rules/threshold.rule';
import { ProductRule } from './rules/product.rule';
export interface DiscountRule {
  apply(cart: any, discount: Discount): number;
}

export class DiscountEngine {
  private rules = {
    PERCENTAGE: new PercentageRule(),
    THRESHOLD: new ThresholdRule(),
    PRODUCT: new ProductRule(),
  };

  calculate(cart: any, discounts: any[]): number {
    let totalDiscount = 0;

    for (const discount of discounts) {
      const rule = this.rules[discount.type];

      if (!rule) continue;

      totalDiscount += rule.apply(cart, discount);
    }

    return totalDiscount;
  }
}
