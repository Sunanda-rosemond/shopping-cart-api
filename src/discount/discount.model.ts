export enum DiscountType {
  PERCENTAGE = 'PERCENTAGE',
  THRESHOLD = 'THRESHOLD',
  PRODUCT = 'PRODUCT',
}

export interface Discount {
  name: string;
  id: string;
  type: DiscountType;
  value: number; // % or fixed amount
  minSpend?: number;
  productId?: string;
  active: boolean;
}
