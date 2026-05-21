import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { LancheForm } from './features/lanches/lanche-form/lanche-form';
import { LancheList } from './features/lanches/lanche-list/lanche-list';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'cadastrar-lanche', component: LancheForm },
  { path: 'lanches', component: LancheList },
  { path: '**', redirectTo: '' },
];
