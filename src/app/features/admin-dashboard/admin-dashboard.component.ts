import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/auth/auth.service';

export interface AuditLog {
    id: string;
    timestamp: Date;
    action: 'LOGIN_SUCCESS' | 'LOGIN_FAILURE' | 'LOGOUT' | 'USER_UPDATE' | 'ROLE_CHANGE';
    user: string;
    details: string;
}

@Component({
    selector: 'app-admin-dashboard',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './admin-dashboard.component.html',
    styleUrl: './admin-dashboard.component.scss'
})
export class AdminDashboardComponent {
    authService = inject(AuthService);

    auditLogs: AuditLog[] = [
        {
            id: '1',
            timestamp: new Date(),
            action: 'LOGIN_SUCCESS',
            user: 'admin@example.com',
            details: 'Successful administrative login from IP 192.168.1.1'
        },
        {
            id: '2',
            timestamp: new Date(Date.now() - 3600000),
            action: 'USER_UPDATE',
            user: 'admin@example.com',
            details: 'Updated profile settings for user: user@test.com'
        },
        {
            id: '3',
            timestamp: new Date(Date.now() - 7200000),
            action: 'LOGIN_FAILURE',
            user: 'unknown@hacker.com',
            details: 'Invalid password attempt from IP 10.0.0.5'
        },
        {
            id: '4',
            timestamp: new Date(Date.now() - 86400000),
            action: 'ROLE_CHANGE',
            user: 'admin@example.com',
            details: 'Changed role for Ujwal to ADMIN'
        },
        {
            id: '5',
            timestamp: new Date(Date.now() - 90000000),
            action: 'LOGOUT',
            user: 'user@test.com',
            details: 'User logged out successfully'
        }
    ];

    getActionClass(action: string): string {
        switch (action) {
            case 'LOGIN_SUCCESS': return 'status-success';
            case 'LOGIN_FAILURE': return 'status-error';
            case 'ROLE_CHANGE': return 'status-warning';
            default: return 'status-info';
        }
    }
}
