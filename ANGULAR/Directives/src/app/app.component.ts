import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'abushahma - Angular Directives Showcase';

  // *ngFor Example
  fruits: string[] = ['🍎 Apple', '🍌 Banana', '🥭 Mango', '🍊 Orange'];

  // *ngIf Example
  isLoggedIn: boolean = true;

  // ngClass & ngStyle Example
  users = [
    { name: 'abushahma', status: 'active' },
    { name: 'abushahma', status: 'inactive' },
    { name: 'abushahma', status: 'active' },
    { name: 'abushahma', status: 'inactive' },
    { name: 'abushahma', status: 'active' },
    { name: 'abushahma', status: 'inactive' }
  ];
}
