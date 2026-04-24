import { DiscountRule } from '../discount-engine';

export class PercentageRule implements DiscountRule {
  apply(cart: any, discount): number {
    const subtotal = cart.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );

    return (subtotal * discount.value) / 100;
  }
}
