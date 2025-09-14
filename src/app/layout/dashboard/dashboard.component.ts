import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { selectUser_ProfileState, userProfile } from 'src/app/Shared/appState';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
  user$:Observable<userProfile>| null = null

  constructor(
    private store:Store
  ){
    this.store.select(selectUser_ProfileState).subscribe((res:any)=>{
    console.log(res);
    })
    
  }
}
