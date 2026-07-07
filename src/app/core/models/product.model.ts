export type ProductStatus = 'available' | 'reserved' | 'expired';

export interface Product {
  id: number;
  name: string;
  quantity: number;
  expiration_date: string;
  status: ProductStatus;
  warehouse: number; // FK id
}

export interface MoveResponse {
  message: string;
  product: string;
  new_warehouse: string;
}

export interface MoveErrorResponse {
  error: string;
}