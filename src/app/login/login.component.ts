import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { data } from '../Shared/Data';
import { Store } from '@ngrx/store';
import { login_action } from '../Shared/appState';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
   username = '';
  password = '';
  errorMessage = '';
  userdata= data
  constructor(private route:Router,
              private store:Store
  ) {
    console.log(data);
    
  }
  onLogin() {
    console.log(this.username,this.password);
    
    const user = this.userdata.find((ob: any) => ob.username === this.username && ob.password === this.password);
if (user) {
  this.store.dispatch(login_action({ user }));
  this.route.navigateByUrl('main');
} else {
  console.log('Invalid username or password');
}
}
}
