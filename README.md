# Enterprise-Ready Angular Application

This project is a scalable, secure, and maintainable Angular application built following enterprise best practices. It serves as a comprehensive demonstration of advanced Angular concepts and secure authentication/authorization patterns.

## 🚀 Accomplishments

### Module 15–16: Security & Testing
- **JWT Interceptor**: Implemented a robust HTTP interceptor to automatically attach Bearer tokens to outgoing requests and handle token refreshment seamlessly.
- **Unit Testing**: Project structured for testing using Vitest and JSDOM, ready for comprehensive component and service validation.
- **Admin Panel**: Built a dedicated Admin Dashboard with restricted access, statistical overviews, and an integrated **Audit Logging** UI.
- **Role-Based Access Control (RBAC)**: Secure authorization system using `roleGuard` and `authGuard`.

### Module 17–18: Advanced Angular
- **Standalone Components**: 100% adoption of the standalone component architecture for improved modularity and less boilerplate.
- **Angular Signals**: Utilized Signals for reactive, efficient, and fine-grained state management across the application (e.g., `AuthService`).
- **Enterprise Best Practices**:
  - Type-safe environment configuration with `env.d.ts`.
  - Scalable folder structure (Core, Features, Shared).
  - Advanced Routing with functional guards/redirects.

## 🏗️ Application Architecture & Flow

```mermaid
graph TD
    subgraph "Frontend Layer (Angular 21)"
        UI[Standalone Components]
        State[Signals State Management]
        G[Guards: Auth, Guest, Role]
        I[JWT Interceptor]
        S[AuthService & API]
    end

    subgraph "Backend Layer (Node.js/Mongoose)"
        C[Auth Controller]
        AS[Auth Service]
        M[User Model]
        DB[(MongoDB)]
    end

    subgraph "Security Flow"
        Req[User Request] --> G
        G -->|Authorized| UI
        UI --> State
        State --> S
        S --> I
        I -->|Authenticated Request| C
        C --> AS
        AS --> M
        M --> DB
    end
```

## 🔄 User Flow Diagram

```mermaid
sequenceDiagram
    participant User
    participant Guard
    participant Pages
    participant API

    User->>Guard: Visit /dashboard
    alt Not Logged In
        Guard-->>User: Redirect to /login
    else Logged In (User Role)
        Guard-->>Pages: Show User Dashboard
    else Logged In (Admin Role)
        Guard-->>Pages: Show Admin Dashboard
    end

    User->>Pages: Performs Action
    Pages->>API: HTTP Request + Bearer Token
    API-->>Pages: JSON Response
    Pages-->>User: Update UI (Signals)
```

## 🛠️ Pending Features
- **Audit Logging**: Tracking sensitive actions, login history, and security events (currently in planning).
- **Comprehensive Unit Tests**: Expanding the `spec.ts` coverage for all core services and features.
