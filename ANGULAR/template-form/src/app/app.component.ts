import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'abushahma - Angular Template-Driven Form Example';

  // Model for form
  user = {
    name: '',
    email: '',
    password: '',
    gender: '',
    country: ''
  };

  countries = ['India', 'USA', 'UK', 'Australia'];

  onSubmit(form: any) {
    console.log('Form Data:', form.value);
    alert('Form Submitted Successfully! 🎉');
    form.reset();
  }
}
