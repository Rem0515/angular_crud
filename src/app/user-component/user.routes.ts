import { Routes } from '@angular/router';
import { UserComponent } from './user-component';
import { UserListComponent } from './user-list-component/user-list-component';
import { UserDetailsComponent } from './user-details-component/user-details-component';
import { UserCreateComponent } from './user-create-component/user-create-component';
import { UserUpdateComponent } from './user-update-component/user-update-component';

export const userRoutes: Routes = [
  {
    path: '',
    component: UserComponent,
    children: [
      {
        path: '',
        redirectTo: 'list',
        pathMatch: 'full'
      },
      {
        path: 'list', // please add a redirect here if the user visits the 'user' route
        component: UserListComponent
      },
      {
        path: 'details/:id',
        component: UserDetailsComponent,
      },
      {
        path: 'create',
        component: UserCreateComponent,
      },
      {
        path: 'update/:id',
        component: UserUpdateComponent,
      }
    ],
  }
];
