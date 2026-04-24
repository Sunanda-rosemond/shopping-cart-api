import { DiscountEngine } from './discount-engine';

describe('DiscountEngine', () => {
  const engine = new DiscountEngine();

  it('should apply percentage discount', () => {
    const cart = {
      items: [{ price: 100, quantity: 2 }],
    };

    const discounts = [{ type: 'PERCENTAGE', value: 10 }];

    const result = engine.calculate(cart, discounts);

    expect(result).toBe(20);
  });

  it('should apply threshold discount', () => {
    const cart = {
      items: [{ price: 100, quantity: 2 }],
    };

    const discounts = [{ type: 'THRESHOLD', value: 10, minSpend: 100 }];

    const result = engine.calculate(cart, discounts);

    expect(result).toBe(10);
  });
});
