import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'user',
    loadChildren: () => import('./user-component/user.routes').then(m => m.userRoutes),
  }
];
