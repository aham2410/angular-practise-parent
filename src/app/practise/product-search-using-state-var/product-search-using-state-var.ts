import { Component, inject, signal } from '@angular/core';
import { SearchApi } from '../product-search/search-api';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, debounceTime, distinctUntilChanged, filter, map, of, startWith, switchMap } from 'rxjs';

export interface ProductResponse {
  limit: number;
  products: any[];
  skip: number;
  total: number;
}

interface ProductState {
  products: any[];
  error: string | null;
  loading: boolean;
}

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-product-search-using-state-var',
  styleUrl: './product-search-using-state-var.css',
  templateUrl: './product-search-using-state-var.html',
})

export class ProductSearchUsingStateVar {

  private searchApi: SearchApi = inject(SearchApi);

  public search = new FormControl('', { nonNullable: true });

  private idleState: ProductState = {
    products: [],
    error: null,
    loading: false
  };

  private product$ = this.search.valueChanges
  .pipe(
    map((searchTerm: string) => searchTerm.trim()),
    filter((searchTerm: string) => searchTerm.length > 0),
    debounceTime(500),
    distinctUntilChanged(),
    switchMap((searchTerm: string) => {
      return this.searchApi.searchProducts(searchTerm)
      .pipe(
        map((response: ProductResponse) => {return { ...this.idleState, products: response.products }}),
        startWith( {...this.idleState, loading: true}),
        catchError((error) => {
          console.error(error);
          return of({...this.idleState, error: 'Error fetching products'});
        })
      );
    }
      )
  );

  public products = toSignal(this.product$ , { initialValue: this.idleState });
}
