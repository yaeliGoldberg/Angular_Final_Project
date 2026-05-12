import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { WebsiteUsersService } from '../../core/WebsiteUsersService';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  imports: [FormsModule,CommonModule]
})
export class LoginComponent {

  username = '';
  password = '';
  errorMessage = '';

  constructor(
    private usersService: WebsiteUsersService,
    private router: Router
  ) { }

  login() {

    const user = this.usersService.login(this.username, this.password);

    if (!user) {
      this.errorMessage = 'שם או סיסמה שגויים';
      return;
    }

    // אם הצליח להתחבר
    this.errorMessage = '';

    if (user.role === 'teacher') {
      this.router.navigate(['/lessons']);
    }

    if (user.role === 'secretary') {
      this.router.navigate(['/registrations']);
    }
  }

}
