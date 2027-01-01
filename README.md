# AuthFlow

A modern authentication application built with **Angular 22** and **Supabase**, featuring secure user authentication, Google OAuth, password recovery, and a personalized dashboard.

AuthFlow demonstrates a complete authentication experience with a clean, responsive interface, reusable application architecture, and a deployment-ready setup.

**Live Demo:** [https://rohith209.github.io/auth-flow/](https://rohith209.github.io/auth-flow/)

---

## Overview

AuthFlow is a full-stack authentication frontend that integrates Angular with Supabase Authentication to provide a seamless account management experience.

The application supports email-based authentication and Google sign-in, with dedicated pages for registration, login, password recovery, and authenticated user experiences.

The interface follows a minimal, modern design approach with responsive layouts, light and dark themes, form validation, and clear user feedback.

## Features

### Authentication

- **User Registration** – Create an account using full name, email address, and password.
- **Email Verification** – Verify email addresses through Supabase confirmation emails.
- **User Login** – Authenticate using registered email and password.
- **Google OAuth** – Sign up or sign in using a Google account.
- **Forgot Password** – Request a password recovery email.
- **Password Reset** – Set a new password through the recovery flow.
- **User Sign-out** – Securely end the authenticated session.

### User Experience

- Modern split-screen authentication layouts.
- Responsive design for different screen sizes.
- Light and dark theme support.
- Password visibility toggles.
- Reactive form validation.
- Password and confirm-password matching validation.
- Terms and conditions acceptance.
- Loading indicators and contextual success/error messages.
- Consistent design tokens and reusable styling patterns.

### Dashboard & Profile

- Protected dashboard for authenticated users.
- Personalized user information.
- Profile details including name, email, and account information.
- Account verification status.
- Authentication provider information.
- Sign-out functionality.

### Application Architecture

- Angular standalone components.
- Lazy-loaded routes.
- Authentication and guest route guards.
- Centralized authentication service.
- Signal-based authentication state management.
- Reactive forms and custom validation.
- Supabase session management.

---

## Technology Stack

| Technology             | Purpose                                 |
| ---------------------- | --------------------------------------- |
| Angular 22             | Frontend framework                      |
| TypeScript             | Application development                 |
| SCSS                   | Component styling                       |
| Supabase               | Authentication and session management   |
| Supabase Auth          | Email/password and OAuth authentication |
| Google OAuth 2.0       | Third-party authentication              |
| Angular Router         | Navigation and route protection         |
| Angular Reactive Forms | Form handling and validation            |
| Angular Signals        | Reactive authentication state           |
| GitHub Actions         | Automated build and deployment          |
| GitHub Pages           | Application hosting                     |

---

## Application Pages

| Page            | Description                                     |
| --------------- | ----------------------------------------------- |
| Login           | Authenticate using email/password or Google     |
| Register        | Create a new account with validated form fields |
| Forgot Password | Request a password recovery email               |
| Reset Password  | Update the account password                     |
| Dashboard       | View the authenticated user experience          |
| Profile         | View personal account information               |

---

## Authentication Flow

AuthFlow uses Supabase Authentication to manage user identity, sessions, and authentication events.

### Email & Password Authentication

1. A user registers with their name, email, and password.
2. Supabase creates the account.
3. A verification email is sent to the registered email address.
4. The user verifies their email.
5. The user can sign in and access protected application routes.

### Google OAuth

1. The user selects Continue with Google.
2. Supabase initiates Google OAuth authentication.
3. Google handles user authentication and consent.
4. Supabase processes the OAuth callback.
5. The user is redirected to the application dashboard.

### Password Recovery

1. The user enters their registered email address.
2. Supabase sends a password recovery email.
3. The recovery link redirects the user to the reset-password page.
4. The user enters and confirms a new password.
5. Supabase updates the account credentials.

---

## Project Structure

The application follows a feature-oriented Angular structure.

```text
src/
├── app/
│   ├── core/
│   │   ├── guards/
│   │   │   ├── auth-guard
│   │   │   └── guest-guard
│   │   │
│   │   └── services/
│   │       ├── auth
│   │       └── supabase
│   │
│   ├── features/
│   │   ├── auth/
│   │   │   ├── login/
│   │   │   ├── register/
│   │   │   ├── forgot-password/
│   │   │   └── reset-password/
│   │   │
│   │   ├── dashboard/
│   │   └── profile/
│   │
│   ├── app.component.ts
│   └── app.routes.ts
│
├── environments/
├── styles.scss
├── index.html
└── main.ts

.github/
└── workflows/
    └── deploy.yml
```

_The structure above represents the application's logical organization; filenames may differ in the actual implementation._

---

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js (compatible with your Angular tooling)
- npm
- Angular CLI
- A Supabase account

### 1. Clone the repository

```bash
git clone https://github.com/rohith209/auth-flow.git

cd auth-flow
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure Supabase

Create a project in [Supabase](https://supabase.com/).

Obtain your project URL and publishable key from the Supabase project settings.

Configure the application with your Supabase credentials using the project's environment configuration.

Example:

```typescript
export const environment = {
  production: false,
  supabaseUrl: 'YOUR_SUPABASE_PROJECT_URL',
  supabaseKey: 'YOUR_SUPABASE_PUBLISHABLE_KEY',
};
```

Use your actual environment configuration structure if it differs from this example.

**Security note:** Only use the Supabase publishable key in the frontend. Never expose the Supabase secret or service-role key in client-side code.

### 4. Configure authentication providers

In Supabase:

- Enable Email authentication.
- Configure email confirmation.
- Enable Google as an authentication provider.
- Configure the Google OAuth client credentials.
- Set the correct Site URL and allowed redirect URLs.

For local development, add:

```text
http://localhost:4200/**
```

For production, add:

```text
https://rohith209.github.io/auth-flow/**
```

The Google OAuth authorized redirect URI should point to the Supabase authentication callback:

```text
https://YOUR_SUPABASE_PROJECT_ID.supabase.co/auth/v1/callback
```

### 5. Run the application

```bash
ng serve
```

Open:

```text
http://localhost:4200/
```

### 6. Build for production

```bash
ng build --configuration production
```

---

## Deployment

AuthFlow is deployed using **GitHub Actions and GitHub Pages**.

The workflow automates the following steps:

1. Checks out the repository.
2. Sets up the Node.js environment.
3. Installs project dependencies.
4. Builds the Angular application.
5. Configures the GitHub Pages routing fallback.
6. Uploads the production build artifact.
7. Deploys the application to GitHub Pages.

The production build uses the repository-specific base URL:

```bash
npx ng build --configuration production --base-href /auth-flow/
```

### Live Application

[Open AuthFlow](https://rohith209.github.io/auth-flow/)

---

## Design & Development Principles

The application was developed with an emphasis on:

- **Separation of concerns:** Authentication logic is centralized in dedicated services.
- **Reusability:** Standalone components and shared styling patterns.
- **Reactive architecture:** Angular Signals for application authentication state.
- **Route protection:** Guards to control access to authenticated and guest-only pages.
- **User feedback:** Clear validation, loading, error, and success states.
- **Responsive design:** Layouts that adapt to different screen sizes.
- **Maintainability:** Organized application structure and consistent styling.
- **Security awareness:** Supabase-managed authentication and safe handling of client credentials.

---

## Future Enhancements

Potential improvements include:

- User profile editing.
- Profile avatar upload.
- Password strength indicator.
- Multi-factor authentication.
- Account deletion.
- Session and device management.
- Additional authentication providers.
- Automated unit and integration tests.
- End-to-end authentication testing.

---

## Author

**Rohith Sai Pasupuleti**

Software Engineer | UI Developer

[GitHub](https://github.com/rohith209)

---

_Built with Angular, TypeScript, SCSS, and Supabase._
