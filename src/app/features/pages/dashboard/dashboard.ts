import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../../core/services/auth';
import { DatePipe } from '@angular/common';

@Component({
  imports: [RouterLink, DatePipe],
  selector: 'app-dashboard',
  styleUrl: './dashboard.scss',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  private readonly auth = inject(Auth);
  private router = inject(Router);

  readonly user = this.auth.user;

  readonly fullName = computed(() => {
    const user = this.user();

    return (
      user?.user_metadata?.['full_name'] ||
      user?.user_metadata?.['fullName'] ||
      user?.email?.split('@')[0] ||
      'there'
    );
  });

  readonly firstName = computed(() => this.fullName().trim().split(' ')[0]);

  readonly email = computed(() => this.user()?.email ?? '');

  readonly emailVerified = computed(() => !!this.user()?.email_confirmed_at);

  readonly memberSince = computed(() => {
    const createdAt = this.user()?.created_at;

    return createdAt ? new Date(createdAt) : null;
  });

  readonly initials = computed(() => {
    const name = this.fullName().trim();

    return name
      .split(/\s+/)
      .slice(0, 2)
      .map((part: string) => part.charAt(0).toUpperCase())
      .join('');
  });

  async signout(): Promise<void> {
    await this.auth.signout();
    this.router.navigate(['/login']);
  }
}
