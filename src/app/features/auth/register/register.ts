import { Component, inject, signal } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { Auth } from '../../../core/services/auth';
import { Router, RouterLink } from '@angular/router';

function passwordsMatch(control: AbstractControl): ValidationErrors | null {
  const password = control.get('password')?.value;
  const confirmPassword = control.get('confirmPassword')?.value;

  if (!confirmPassword) {
    return null;
  }

  return password === confirmPassword ? null : { passwordsMismatch: true };
}

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-register',
  styleUrl: './register.scss',
  templateUrl: './register.html',
})
export class Register {
  registerForm!: FormGroup;
  fb = inject(FormBuilder);
  authSvc = inject(Auth);
  router = inject(Router);

  private loading = signal(false);
  private showPassword = signal(false);
  private showConfirmPassword = signal(false);
  private errorMessage = signal<string>('');
  private successMessage = signal<string>('');

  constructor() {
    this.registerForm = this.fb.group(
      {
        fullName: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(10)]],
        confirmPassword: ['', [Validators.required]],
        acceptTerms: [false, Validators.requiredTrue],
      },
      {
        validators: passwordsMatch,
      },
    );
  }

  async onSubmit(): Promise<void> {
    this.registerForm.markAllAsTouched();
    this.loading.set(true);
    if (this.registerForm.invalid) {
      return;
    }
    this.errorMessage.set('');
    this.successMessage.set('');

    const { fullName, email, password } = this.registerForm.getRawValue();
    try {
      const { data } = await this.authSvc.signup(fullName!, email!, password!);
      if (!data.session) {
        this.successMessage.set(
          'Registration successful! Please check your email and verify your account.',
        );
        return;
      }

      await this.router.navigate(['/dashboard']);
    } catch (error: unknown) {
      this.errorMessage.set(
        error instanceof Error ? error.message : 'Something went wrong. Please try again.',
      );
    } finally {
      this.loading.set(false);
    }
  }

  async onGoogleSignup(): Promise<void> {
    this.errorMessage.set('');
    this.successMessage.set('');

    try {
      const { error } = await this.authSvc.googleSignin();

      if (error) {
        this.errorMessage.set(error.message);
      }
    } catch (error) {
      this.errorMessage.set('Unable to sign up with Google. Please try again.');
    }
  }
}
