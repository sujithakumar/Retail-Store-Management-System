import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';

@Service()
export class ApiService {

    private http$ = inject(HttpClient);

    get<T>(url: string) {
        return this.http$.get<T>(url);
    }
}
