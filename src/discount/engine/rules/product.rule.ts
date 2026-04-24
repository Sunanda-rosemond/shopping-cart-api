import { DiscountRule } from '../discount-engine';
export class ProductRule implements DiscountRule {
  apply(cart: any, discount): number {
    let discountAmount = 0;

    for (const item of cart.items) {
      if (item.productId === discount.productId) {
        discountAmount += (item.price * item.quantity * discount.value) / 100;
      }
    }

    return discountAmount;
  }
}
