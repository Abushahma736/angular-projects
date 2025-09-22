import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent {
  title = 'abushahma - Angular Pipes Example';

  name: string = 'abushahma';
  today: Date = new Date();
  price: number = 1999.99;
}
