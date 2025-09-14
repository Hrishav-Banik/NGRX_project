import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';

const routes: Routes = [
  {path:'login',loadChildren:()=> import('./login/login.module').then(m => m.LoginModule)},
  {path:'main',loadChildren:()=>import('./layout/layout.module').then(m=>m.LayoutModule)},
  {path:'',redirectTo:'login', pathMatch:'full'},
  // {
  //   path: '**',
  //   redirectTo: 'login'
  // }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {
  
 }

