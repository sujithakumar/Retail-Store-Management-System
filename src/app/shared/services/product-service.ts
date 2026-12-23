import { inject, Service } from '@angular/core';
import { ApiService } from '../../core/services/api-service';
import { API_URL } from '../../helper_files/api_urls';
import { iProduct } from '../../features/dashboard/store/products/products.state';
import { map, Observable } from 'rxjs';
import { environment } from '../../../environments/environment';


type ProductsPayload = iProduct[] | { products?: iProduct[] };
@Service()
export class ProductService {

    private api_service = inject(ApiService);
    private url = API_URL.product_url;

    // getALLProducts() {
    //    return this.api_service.get<iProduct[]>(this.url);
    // }


    getALLProducts(): Observable<iProduct[]> {
        return this.api_service.get<ProductsPayload>(API_URL.product_url).pipe(
            map((res) => {
                if (Array.isArray(res)) {
                    return res;
                }
                return environment.useStaticMock && Array.isArray(res?.products)
                    ? res.products
                    : [];
            })
        );
    }

}
