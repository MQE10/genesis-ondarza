import { Routes } from '@angular/router';
import { Home } from './pages/home';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'proyecto/:slug', loadComponent: () => import('./pages/project').then((m) => m.ProjectPage) },
  { path: '**', redirectTo: '' },
];
