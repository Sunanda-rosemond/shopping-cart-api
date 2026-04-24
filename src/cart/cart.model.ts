export type CartStatus = 'ACTIVE' | 'CHECKED_OUT' | 'EXPIRED';

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface Cart {
  id: string;
  items: CartItem[];
  status: CartStatus;
  lastUpdated: number;
}
