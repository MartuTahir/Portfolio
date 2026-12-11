import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Martina Tahir · Desarrollo de Software',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  { path: '**', redirectTo: '' },
];
