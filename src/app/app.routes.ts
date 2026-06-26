import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
  },
  {
    path: 'cadastrar-lanche',
    loadComponent: () => import('./features/lanches/lanche-form/lanche-form').then((m) => m.LancheForm),
  },
  {
    path: 'lanches',
    loadComponent: () => import('./features/lanches/lanche-list/lanche-list').then((m) => m.LancheList),
  },
  {
    path: 'lanches/:id',
    loadComponent: () => import('./features/lanches/lanche-detail/lanche-detail').then((m) => m.LancheDetail),
  },
  { path: '**', redirectTo: '' },
];
