import { Component, computed, inject } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { remixStore2Fill, remixStore2Line } from '@ng-icons/remixicon';
import { lucideArrowRightCircle, lucideArchiveRestore } from '@ng-icons/lucide';
import { Dashboard_Cards } from '../../../../helper_files/dashboard';
import { Store } from '@ngrx/store';
import { selectError, selectLoading } from '../../store/products/products.reducer';
import { loadProducts } from '../../store/products/products.action';
import { selectActiveProducts, selectInActiveProducts, selectTotalStockUnits } from '../../store/products/products.selector';
import { CommonModule } from '@angular/common';

@Component({
  imports: [NgIcon, CommonModule],
  selector: 'app-dashboard-cards',
  styleUrl: './dashboard-cards.css',
  templateUrl: './dashboard-cards.html',
  providers: [provideIcons({ remixStore2Fill, lucideArrowRightCircle, remixStore2Line, lucideArchiveRestore})],
})
export class DashboardCards {
  final_data: any;
  fwdIcon = "lucideArrowRightCircle";
  private store = inject(Store);
  loading = this.store.selectSignal(selectLoading);
  error = this.store.selectSignal(selectError);

  outOfStockProducts = this.store.selectSignal(selectInActiveProducts);
  inHandProducts = this.store.selectSignal(selectActiveProducts);
  totalProductsInInventory = this.store.selectSignal(selectTotalStockUnits)

  ngOnInit(): void {
    this.store.dispatch(loadProducts());
  }

 // Recomputes automatically whenever the store updates
  cardData = computed(() =>
    Dashboard_Cards.map((item) => {
      if (item.id === 'out_of_stock') {
        return { ...item, count: this.outOfStockProducts().length };
      }
      if(item.id === 'in_hand'){
        return {...item, count: this.inHandProducts().length}
      }
      if(item.id === 'in_inventory'){
         return {...item, count: this.totalProductsInInventory()}
      }
      return { ...item };
    })
  );




}
