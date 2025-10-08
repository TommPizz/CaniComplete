
import { Routes } from '@angular/router';
import { CaneList } from './cane-list/cane-list';
import { NewCane } from './new-cane/new-cane';

export const routes: Routes = [
  
  {
    path: 'login',
    loadComponent: () => import('./login/login').then(m => m.LoginComponent)
  },


  {
    path: 'cani',
    component: CaneList
  },
  {
    path: 'nuovo-cane',
    component: NewCane
  },
  { path: 'modifica-cane/:id',
    component: NewCane 
},

 { path: 'visualizza-cane/:id',
    component: NewCane 
},
   {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: '/login'
  }
];
