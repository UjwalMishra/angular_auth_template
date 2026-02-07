import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';
import { LoginCredentials } from '../../../core/models/auth.models';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  email = '';
  password = '';
  loading = signal(false);
  error = signal('');

  onLogin(): void {
    const creds: LoginCredentials = { email: this.email, password: this.password };
    this.loading.set(true);
    this.error.set('');


    this.authService.login(creds).subscribe({
      next: () => {
        const user = this.authService.currentUser();
        const destination = user?.role === 'ADMIN' ? '/admin' : '/dashboard';
        this.router.navigate([destination]);
        this.loading.set(false);
      },

      error: (err: any) => {
        this.error.set(err.error?.message || 'Login failed.');
        this.loading.set(false);
      }
    });

  }
}
