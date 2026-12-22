import { inject, Service } from '@angular/core';
import { ApiService } from '../../core/services/api-service';
import { API_URL } from '../../helper_files/api_urls';
import { iProduct } from '../../features/dashboard/store/products/products.state';

@Service()
export class ProductService {

    private api_service = inject(ApiService);
    private url = API_URL.product_url;

    getALLProducts() {
       return this.api_service.get<iProduct[]>(this.url);
    }


}
