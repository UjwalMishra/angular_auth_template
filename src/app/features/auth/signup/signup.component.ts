import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';
import { RegisterCredentials } from '../../../core/models/auth.models';

@Component({
    selector: 'app-signup',
    standalone: true,
    imports: [FormsModule, RouterLink],
    templateUrl: './signup.component.html',
    styleUrl: './signup.component.scss'
})
export class SignupComponent {
    private authService = inject(AuthService);
    private router = inject(Router);

    username = '';
    email = '';
    password = '';
    loading = signal(false);
    error = signal('');

    onSignup(): void {
        const creds: RegisterCredentials = {
            username: this.username,
            email: this.email,
            password: this.password
        };
        this.loading.set(true);
        this.error.set('');

        this.authService.register(creds).subscribe({
            next: () => {
                this.router.navigate(['/dashboard']);
                this.loading.set(false);
            },
            error: (err: any) => {
                this.error.set(err.error?.message || 'Registration failed.');
                this.loading.set(false);
            }
        });
    }
}
