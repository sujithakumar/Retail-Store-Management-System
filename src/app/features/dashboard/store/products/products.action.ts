import { createAction, props } from "@ngrx/store";
import { iProduct } from "./products.state";


export const loadProducts = createAction('[Product] Load all products');
export const loadProductsSuccess =
    createAction('[Product] Load all products : Response - Success', props<{ products: iProduct[] }>());
export const loadProductsError =
    createAction('[Product] Load all products : Response - Error', props<{ error: any }>());

