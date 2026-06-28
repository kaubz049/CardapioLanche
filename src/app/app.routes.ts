import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login').then((m) => m.Login),
  },
  {
    path: 'registrar',
    loadComponent: () => import('./features/usuarios/usuario-form/usuario-form').then((m) => m.UsuarioForm),
  },
  {
    path: 'lanches',
    canActivate: [authGuard],
    loadComponent: () => import('./features/lanches/lanche-list/lanche-list').then((m) => m.LancheList),
  },
  {
    path: 'lanches/:id',
    canActivate: [authGuard],
    loadComponent: () => import('./features/lanches/lanche-detail/lanche-detail').then((m) => m.LancheDetail),
  },
  {
    path: 'cadastrar-lanche',
    canActivate: [authGuard],
    loadComponent: () => import('./features/lanches/lanche-form/lanche-form').then((m) => m.LancheForm),
  },
  {
    path: 'usuarios',
    canActivate: [authGuard],
    loadComponent: () => import('./features/usuarios/usuario-list/usuario-list').then((m) => m.UsuarioList),
  },
  {
    path: 'cadastrar-usuario',
    canActivate: [authGuard],
    loadComponent: () => import('./features/usuarios/usuario-form/usuario-form').then((m) => m.UsuarioForm),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
