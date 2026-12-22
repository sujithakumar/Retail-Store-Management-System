import { inject, Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { ProductService } from "../../../../shared/services/product-service";
import { Store } from "@ngrx/store";
import * as PRODUCT_ACTIONS from "./products.action";
import { catchError, map, mergeMap, of, switchMap } from "rxjs";
import { iProduct } from "./products.state";


@Injectable()
export class productsEffects {
    actions$ = inject(Actions);
    service = inject(ProductService);

    loadProducts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PRODUCT_ACTIONS.loadProducts),
      switchMap(() =>
        this.service.getALLProducts().pipe(
          map((products) => PRODUCT_ACTIONS.loadProductsSuccess({ products })),
          catchError((error) => of(PRODUCT_ACTIONS.loadProductsError({ error })))
        )
      )
    )
  );
}