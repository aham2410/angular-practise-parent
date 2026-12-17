import { Routes } from '@angular/router';


export const routes: Routes = [
    {
        path: 'product-search',
        loadComponent: () =>
            import('./practise/product-search/product-search')
                .then(m => m.ProductSearch)    

    },
    {
        path: 'product-search-using-state-var',
        loadComponent: () =>
            import('./practise/product-search-using-state-var/product-search-using-state-var')
                .then(m => m.ProductSearchUsingStateVar)
    }
];
