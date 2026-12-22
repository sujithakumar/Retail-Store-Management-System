import { createSelector } from "@ngrx/store";
import { selectProducts } from "./products.reducer";



export const selectAllProducts = createSelector(
    selectProducts,
    (products) => products
);

export const selectActiveProducts = createSelector(
    selectProducts,
    (products) => products.filter((data) => (data.status === 'active' && data.stock > 0))
);

export const selectInActiveProducts = createSelector(
    selectProducts,
    (products) => products.filter((data) => (data.status === 'inactive' || data.stock === 0))
);

export const selectProductById = (id: number) => createSelector(
        selectProducts,
        (products) => products.find((p) => p.id === id)
);

export const selectLowStockProducts = createSelector(
  selectProducts,
  (products) => products.filter((p) => p.stock > 0 && p.stock <= p.minStock)
);

export const selectTotalStockUnits = createSelector(
  selectActiveProducts,
  (products) => products.reduce((sum, data) => sum + data.stock, 0)
);

