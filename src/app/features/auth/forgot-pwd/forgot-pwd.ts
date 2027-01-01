import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Auth } from '../../../core/services/auth';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-forgot-pwd',
  styleUrl: './forgot-pwd.scss',
  templateUrl: './forgot-pwd.html',
})
export class ForgotPwd {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(Auth);

  readonly loading = signal(false);
  readonly errorMessage = signal('');
  readonly successMessage = signal('');

  readonly forgotPasswordForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
  });

  async onSubmit(): Promise<void> {
    this.forgotPasswordForm.markAllAsTouched();

    if (this.forgotPasswordForm.invalid || this.loading()) {
      return;
    }

    this.loading.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    const email = this.forgotPasswordForm.controls.email.value!;

    try {
      const { error } = await this.authService.resetPwd(email);

      if (error) {
        throw error;
      }

      this.successMessage.set(
        'If an account exists for this email, you will receive a password reset link shortly.',
      );
    } catch (error: unknown) {
      this.errorMessage.set(
        error instanceof Error
          ? error.message
          : 'Unable to process your request. Please try again.',
      );
    } finally {
      this.loading.set(false);
    }
  }
}
