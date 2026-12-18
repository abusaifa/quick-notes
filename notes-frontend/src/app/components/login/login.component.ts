import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  isRegisterMode: boolean = false;
  firstName: string = '';
  lastName: string = '';
  email: string = '';
  password: string = '';
  errorMessage: string = '';
  successMessage: string = '';

  constructor(private authService: AuthService, private router: Router) {}

  toggleMode(): void {
    this.isRegisterMode = !this.isRegisterMode;
    this.errorMessage = '';
    this.successMessage = '';
  }

  submit(): void {
    this.errorMessage = '';
    this.successMessage = '';

    if (this.isRegisterMode) {
      this.authService.register({
        firstName: this.firstName,
        lastName: this.lastName,
        email: this.email,
        password: this.password
      }).subscribe({
        next: () => {
          this.successMessage = 'Account created! You can now log in.';
          this.isRegisterMode = false;
        },
        error: () => {
          this.errorMessage = 'Registration failed. Email may already exist.';
        }
      });
    } else {
      this.authService.login(this.email, this.password).subscribe({
        next: () => this.router.navigate(['/notes']),
        error: () => {
          this.errorMessage = 'Invalid email or password.';
        }
      });
    }
  }
}
