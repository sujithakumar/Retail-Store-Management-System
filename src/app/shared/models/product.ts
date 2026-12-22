export interface Product {
  id: number;
  name: string;
  stock: number;
  minStock: number;
  status: 'active' | 'inactive';
}