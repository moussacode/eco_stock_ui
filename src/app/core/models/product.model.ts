import { Warehouse } from "./warehouse.model";

export type ProductStatus = 'available' | 'reserved' | 'expired';

export interface Product {
  id: number;
  name: string;
  quantity: number;
  expiration_date: string;
  status: ProductStatus;
  warehouse: Warehouse; // FK id
}

// core/models/product.model.ts
export interface MoveResponse {
  message: string;
  product: Product; // ← objet complet sérialisé, plus des strings séparées
}

export interface MoveErrorResponse {
  error: string;
}