import { computed, inject, Service, signal } from '@angular/core';
import { Supabase } from './supabase';
import { AuthChangeEvent, Session } from '@supabase/supabase-js';

@Service()
export class Auth {
  private readonly supabaseSvc = inject(Supabase);
  private readonly supabase = this.supabaseSvc.client;

  private readonly _session = signal<Session | null>(null);
  readonly session = this._session.asReadonly();
  readonly user = computed(() => this.session()?.user ?? null);

  readonly authenticated = computed(() => !!this.user());

  readonly loading = signal(true);

  constructor() {
    this.supabase.auth.onAuthStateChange((_event: AuthChangeEvent, session: Session | null) => {
      this._session.set(session);
      this.loading.set(false);
    });

    this.initializeSession();
  }

  async initializeSession(): Promise<void> {
    const { data, error } = await this.supabase.auth.getSession();
    if (error) {
      console.log('Error with Supabase login', error.message);
    }

    this._session.set(data.session);
    this.loading.set(false);
  }

  //New User
  async signup(fullName: string, email: string, password: string) {
    return this.supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          fullName: fullName,
        },
      },
    });
  }

  //Existing User Login
  async signin(email: string, password: string) {
    return this.supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });
  }

  // Logout
  async signout() {
    return this.supabase.auth.signOut();
  }

  //Signin with Google
  async googleSignin() {
    return this.supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        // redirectTo: `${window.location.origin}/dashboard`, //Broken when deployed by using this line
        redirectTo: new URL('dashboard', document.baseURI).toString(),
      },
    });
  }

  //Reset Password
  async resetPwd(email: string) {
    return this.supabase.auth.resetPasswordForEmail(email, {
      redirectTo: new URL('reset-password', document.baseURI).toString(),
    });
  }

  //update password
  async updatePwd(password: string) {
    return this.supabase.auth.updateUser({
      password,
    });
  }
}
