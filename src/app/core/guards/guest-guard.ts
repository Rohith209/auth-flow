import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../services/auth';
import { toObservable } from '@angular/core/rxjs-interop';
import { firstValueFrom, filter } from 'rxjs';

export const guestGuard: CanActivateFn = async () => {
  const authSvc = inject(Auth);
  const router = inject(Router);

  await firstValueFrom(toObservable(authSvc.loading).pipe(filter((loading) => !loading)));

  return authSvc.authenticated() ? router.createUrlTree(['/dashboard']) : true;
};
