import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent {
  title = 'abushahma - Two Way Data Binding Example';
  username: string = '';  // ✅ variable for binding
}
