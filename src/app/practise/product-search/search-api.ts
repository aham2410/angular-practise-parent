import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';

@Service()
export class SearchApi {
    private httpClient: HttpClient = inject(HttpClient);

    searchProducts(searchTerm: string) {
        return this.httpClient.get(`https://dummyjson.com/products/search?q=${searchTerm}`);
    }
}
