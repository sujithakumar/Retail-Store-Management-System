import { environment } from '../../environments/environment'; // adjust path if needed

export const API_URL = {
  product_url: environment.useStaticMock ? environment.apiUrl : `${environment.apiUrl}/products`,
  categories_url: environment.useStaticMock ? environment.apiUrl : `${environment.apiUrl}/categories`,
  customers_url: environment.useStaticMock ? environment.apiUrl : `${environment.apiUrl}/customers`,
  orders_url: environment.useStaticMock ? environment.apiUrl : `${environment.apiUrl}/orders`,
  suppliers_url: environment.useStaticMock ? environment.apiUrl : `${environment.apiUrl}/suppliers`,
} as const;
