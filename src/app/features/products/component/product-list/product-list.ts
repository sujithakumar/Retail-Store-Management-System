import { Component, inject, input } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectAllProducts } from '../../../dashboard/store/products/products.selector';
import { loadProducts } from '../../../dashboard/store/products/products.action';
import { CommonModule } from '@angular/common';

@Component({
  imports: [CommonModule],
  selector: 'app-product-list',
  styleUrl: './product-list.css',
  templateUrl: './product-list.html',
})
export class ProductList {
  private store = inject(Store);
  products = this.store.selectSignal(selectAllProducts)


  ngOnInit(): void {
    this.store.dispatch(loadProducts());
  }
}
