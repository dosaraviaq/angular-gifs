import { Routes } from '@angular/router';
import { authGuard } from './auth/auth-guard';

export const routes: Routes = [
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () => import('./gifs/pages/dashboard-page/dashboard-page'),
    children:[
      {
        path: 'trending',
        loadComponent: () => import('./gifs/pages/trending-page/trending-page')
      },
      {
        path: 'search',
        loadComponent: () => import('./gifs/pages/search-page/search-page')
      },
      {
        path: 'history/:query',
        loadComponent: () => import('./gifs/pages/gif-history/gif-history')
      },
      {
        path: '',
        redirectTo: 'trending',
        pathMatch: 'full',
      },
      {
        path: '**',
        redirectTo: 'trending',
      }
    ]
  },
   {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full',
  },
  {
    path: '**',
    redirectTo: 'dashboard',
  }
];
