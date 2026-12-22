import { Routes } from '@angular/router';
import { Login } from './shared/components/login/login';
import { Dashboard } from './features/dashboard/component/dashboard/dashboard';
import { PageNotFound } from './shared/components/page-not-found/page-not-found';
import { Customer } from './features/customers/component/customer/customer';
import { Orders } from './features/orders/component/orders/orders';
import { ProductList } from './features/products/component/product-list/product-list';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    },
    {
        path: 'login',
        component: Login
    },
    {
        path: 'dashboard',
        component: Dashboard
    },
    {
        path: 'customers',
        component: Customer
    },
    {
        path: 'orders',
        component: Orders
    },
    {
        path: 'products',
        component: ProductList
    },
    {
        path: '**',
        component: PageNotFound
    }

];
