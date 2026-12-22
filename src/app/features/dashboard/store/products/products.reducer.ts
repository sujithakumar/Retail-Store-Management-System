import { createFeature, createReducer, on } from "@ngrx/store";
import * as PRODUCT_ACTIONS from "./products.action";
import { initialProductState } from "./products.state";

export const productFeature = createFeature({
    name: 'products',

    reducer: createReducer(

        initialProductState,

        on(PRODUCT_ACTIONS.loadProducts, (state) => ({
            ...state,
            loading: true,
            error: null
        })),
        on(PRODUCT_ACTIONS.loadProductsSuccess, (state, { products }) => ({
            ...state,
            products,
            loading: false,
            error: null,
        })),
        on(PRODUCT_ACTIONS.loadProductsError, (state, { error }) => ({
            ...state,
            loading: false,
            error
        }))





    )//create-reducer-ends
}); //create-feature ends


export const {
  name: productFeatureKey,
  reducer: productReducer,
  selectProductsState,
  selectProducts,
  selectLoading,
  selectError,
} = productFeature;