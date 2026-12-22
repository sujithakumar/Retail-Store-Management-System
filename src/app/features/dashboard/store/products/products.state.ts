export type ProductStatus = 'active' | 'inactive';

export interface iProduct {
    "id": number,
    "name":string,
    "sku": string,
    "description": string,
    "categoryId": 1,
    "brand": string,
    "price": number,
    "costPrice": number,
    "stock": number,
    "minStock": number,
    "status": ProductStatus,
    "supplierId": number,
    "rating": number,
    "tags": string[],
    "createdAt": Date,
    "updatedAt": Date
}

export interface iProductsResponse {
  products: iProduct[];
}

export interface ProductState {
  products: iProduct[];
  loading: boolean;
  error: unknown;
}

export const initialProductState: ProductState = {
  products: [],
  loading: false,
  error: null,
};