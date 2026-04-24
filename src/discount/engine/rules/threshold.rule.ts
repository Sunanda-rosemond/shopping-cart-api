import { DiscountRule } from '../discount-engine';
export class ThresholdRule implements DiscountRule {
  apply(cart: any, discount): number {
    const subtotal = cart.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );

    if (subtotal >= discount.minSpend) {
      return discount.value;
    }

    return 0;
  }
}
