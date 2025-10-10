
import { Routes } from '@angular/router';
import { LoginComponent } from './login/login'; 
import { CaneList } from './cane-list/cane-list';
import { NewCane } from './new-cane/new-cane';

export const routes: Routes = [

   {
    path: 'login',
    component: LoginComponent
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
  }
];
