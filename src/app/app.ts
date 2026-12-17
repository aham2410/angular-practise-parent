import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet, RouterLink],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Angular Practise');
  readonly practiseItems = signal([
    {
      id: 0,
      name: 'Home',
      url: '/'
    },
    {
      id: 1,
      name: 'Product Search',
      url: '/product-search'
    },
    {
      id: 2,
      name: 'Product Search Using State Var',
      url: '/product-search-using-state-var'
    }
  ]);
}
