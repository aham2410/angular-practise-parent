import { Component, inject, signal } from '@angular/core';
import { SearchApi } from '../product-search/search-api';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-product-search-using-state-var',
  styleUrl: './product-search-using-state-var.css',
  templateUrl: './product-search-using-state-var.html',
})
export class ProductSearchUsingStateVar {

  private searchApi: SearchApi = inject(SearchApi);

  public search = new FormControl('', { nonNullable: true });

  // public products: any[] = [];
  public products = signal<any[]>([]);
}
