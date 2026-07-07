export interface Warehouse {
  id: number;
  name: string;
  location: string;
  capacity: number;
}

export interface AuditResponse {
  warehouse: string;
  location: string;
  total_products: number;
}