import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap, Observable, catchError, throwError, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { User, AuthData, ApiResponse, LoginCredentials, RegisterCredentials } from '../models/auth.models';

@Injectable({ providedIn: 'root' })
export class AuthService {
    private http = inject(HttpClient);
    private router = inject(Router);
    private apiUrl = environment.apiUrl;


    private tokenSignal = signal<string | null>(localStorage.getItem('token'));
    
    private userSignal = signal<User | null>(this.getStoredUser());

    isAuthenticated = computed(() => !!this.tokenSignal());
    currentUser = computed(() => this.userSignal());


    login(credentials: LoginCredentials): Observable<ApiResponse<AuthData>> {
        return this.http.post<ApiResponse<AuthData>>(`${this.apiUrl}/auth/login`, credentials, { withCredentials: true }).pipe(
            tap(res => this.setSession(res.data))
        );
    }

    register(credentials: RegisterCredentials): Observable<ApiResponse<AuthData>> {
        const payload = {
            name: credentials.username,
            email: credentials.email,
            password: credentials.password
        };

        return this.http.post<ApiResponse<AuthData>>(`${this.apiUrl}/auth/signup`, payload, { withCredentials: true }).pipe(
            tap(res => this.setSession(res.data))
        );
    }

    logout(): void {
        this.http.post(`${this.apiUrl}/auth/logout`, {}, { withCredentials: true }).subscribe();
        this.tokenSignal.set(null);
        this.userSignal.set(null);
        localStorage.clear();
        this.router.navigate(['/login']);
    }


    refreshToken(): Observable<ApiResponse<{ accessToken: string }>> {
        return this.http.post<ApiResponse<{ accessToken: string }>>(`${this.apiUrl}/auth/refresh`, {}, { withCredentials: true }).pipe(
            tap(res => {

                const newToken = res.data.accessToken;
                this.tokenSignal.set(newToken);
                localStorage.setItem('token', newToken);
            }),
            catchError(err => {
                this.logout();
                return throwError(() => err);
            })
        );
    }

    syncUser(): void {
        if (this.isAuthenticated()) {
            this.http.get<ApiResponse<{ user: User }>>(`${this.apiUrl}/auth/me`, { withCredentials: true }).subscribe({
                next: (res) => {
                    this.userSignal.set(res.data.user);
                    localStorage.setItem('user', JSON.stringify(res.data.user));
                },
                error: () => this.logout()
            });
        }
    }

    private setSession(authResult: AuthData): void {
        this.tokenSignal.set(authResult.accessToken);
        this.userSignal.set(authResult.user);
        localStorage.setItem('token', authResult.accessToken);
        localStorage.setItem('user', JSON.stringify(authResult.user));
    }




    getToken(): string | null {
        return this.tokenSignal();
    }

    private getStoredUser(): User | null {
        const userJson = localStorage.getItem('user');
        return userJson ? JSON.parse(userJson) : null;
    }
}
