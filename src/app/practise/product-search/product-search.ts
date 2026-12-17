import { Component, inject, signal } from '@angular/core';
import { SearchApi } from './search-api';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, filter, map, switchMap } from 'rxjs';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-product-search',
  styleUrl: './product-search.css',
  templateUrl: './product-search.html',
})
export class ProductSearch {

  private searchApi: SearchApi = inject(SearchApi);

  public search = new FormControl('', { nonNullable: true });

  // public products: any[] = [];
  public products = signal<any[]>([]);

  //Multipe ways to call API based on search term changes

  constructor() {
    
    // api will get called on every search term change and 
    // html template is refreshed with the new products list on every search term change
    // this.callAPIWithoutRxJS();

    // only once api will get called when search term changes 
    // and user stops typing for 300ms and also if the search term is not empty 
    // and also if the search term is different from previous search term
    // and also html template is refreshed with the new products list only when the search term changes 
    // and api is called and response is received
    // and only on next angular lifecycle hook the html template is refreshed with the new products list

    this.callAPIWithRxJS();
    
    // this.callAPIwithRxJSusingSignals();

  }

  private callAPIWithoutRxJS() {
    this.search.valueChanges
      .subscribe((searchTerm: string) => {
        this.callAPI(searchTerm).subscribe((response: any) => {
          console.log(response);
          // this.products = response.products;
          this.products.set(response.products);
        });          
      });
  }

  private callAPIWithRxJS() {
    this.search.valueChanges
      .pipe(
        map((searchTerm: string) => searchTerm.trim()),
        filter((searchTerm: string) => searchTerm.length > 0),
        debounceTime(500),
        distinctUntilChanged(),
        switchMap((searchTerm: string) =>
          this.callAPI(searchTerm)
        )
      ).subscribe((response: any) => {
        // this.products = response.products;
        this.products.set(response.products);
        console.log(response)
      });
  }

  private callAPIwithRxJSusingSignals() {

  }

  private callAPI(searchTerm: string) {
    return this.searchApi.searchProducts(searchTerm)
  }

   
}
