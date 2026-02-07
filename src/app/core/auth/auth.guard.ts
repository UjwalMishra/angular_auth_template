import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';

export const authGuard = () => {
    const authService = inject(AuthService);
    const router = inject(Router);
    if (authService.isAuthenticated()) return true;
    router.navigate(['/login']);
    return false;
};

export const guestGuard = () => {
    const authService = inject(AuthService);
    const router = inject(Router);
    if (!authService.isAuthenticated()) return true;

    const user = authService.currentUser();
    const destination = user?.role === 'ADMIN' ? '/admin' : '/dashboard';
    router.navigate([destination]);
    return false;
};

export const roleGuard = (role: string) => {
    return () => {
        const authService = inject(AuthService);
        const router = inject(Router);
        const user = authService.currentUser();
        if (user?.role === role) return true;
        router.navigate(['/dashboard']);
        return false;
    };
};
