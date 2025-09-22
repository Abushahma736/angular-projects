import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  username: string = '';
  password: string = '';

  login() {
    if (this.username === 'admin' && this.password === '12345') {
      alert('✅ Login Successful!');
    } else {
      alert('❌ Invalid Credentials!');
    }
  }
}
