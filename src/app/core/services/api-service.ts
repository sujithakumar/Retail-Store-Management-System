import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';

@Service()
export class ApiService {

    private readonly BASE_URL = "http://localhost:3000/";

    http$ = inject(HttpClient);

    
}
