import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { SessionService } from '../services/session.service';

// Solo deja pasar a quien tiene sesión con el claim `admin`
export const adminGuard: CanActivateFn = async () => {
  const session = inject(SessionService);
  const router = inject(Router);
  await session.ready;
  return session.isAdmin() || router.createUrlTree(['/']);
};
