export interface User {
    id: string;
    email: string;
    name: string;
    role: 'ADMIN' | 'USER';
}

export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}

export interface AuthData {
    user: User;
    accessToken: string;
}

export interface LoginCredentials {
    email: string;
    password: string;
}

export interface RegisterCredentials {
    username: string;
    email: string;
    password: string;
}
