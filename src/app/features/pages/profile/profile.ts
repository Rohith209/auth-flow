import { Component, computed, inject } from '@angular/core';
import { Auth } from '../../../core/services/auth';
import { DatePipe, TitleCasePipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink, DatePipe, TitleCasePipe],
  selector: 'app-profile',
  styleUrl: './profile.scss',
  templateUrl: './profile.html',
})
export class Profile {
  private readonly auth = inject(Auth);
  private router = inject(Router);
  readonly user = this.auth.user;

  readonly fullName = computed(() => {
    const user = this.user();

    return (
      user?.user_metadata?.['full_name'] ||
      user?.user_metadata?.['fullName'] ||
      user?.email?.split('@')[0] ||
      'User'
    );
  });

  readonly email = computed(() => this.user()?.email ?? '');

  readonly emailVerified = computed(() => !!this.user()?.email_confirmed_at);

  readonly memberSince = computed(() => {
    const createdAt = this.user()?.created_at;

    return createdAt ? new Date(createdAt) : null;
  });

  readonly initials = computed(() => {
    return this.fullName()
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part: string) => part.charAt(0).toUpperCase())
      .join('');
  });

  readonly userId = computed(() => this.user()?.id ?? '');

  readonly provider = computed(() => {
    const identities = this.user()?.identities;

    return identities?.[0]?.provider ?? 'email';
  });

  async signout(): Promise<void> {
    await this.auth.signout();
    this.router.navigate(['/login']);
  }
}
