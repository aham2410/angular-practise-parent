import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { ProductResponse } from '../product-search-using-state-var/product-search-using-state-var';

@Service()
export class SearchApi {
    private httpClient: HttpClient = inject(HttpClient);

    searchProducts(searchTerm: string) {
        return this.httpClient.get<ProductResponse>(`https://dummyjson.com/products/search?q=${searchTerm}`);
    }
}
