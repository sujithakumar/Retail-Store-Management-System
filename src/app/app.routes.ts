import { Routes } from '@angular/router';
import { Login } from './shared/components/login/login';
import { Dashboard } from './features/dashboard/component/dashboard/dashboard';
import { PageNotFound } from './shared/components/page-not-found/page-not-found';

export const routes: Routes = [
    {
        path: '',
        component : Login
    },
    {
        path: 'login',
        component : Login
    },
    {
        path: 'dashboard',
        component : Dashboard
    },
    {
        path: '**',
        component : PageNotFound
    }
];
