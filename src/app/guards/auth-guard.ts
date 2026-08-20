import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Global } from '../services/global';


export const authGuard: CanActivateFn = (route, state) => {

  const router = inject(Router);

  const isAuthenticated = Global.isAuthenticated;

  if (isAuthenticated) {
    return true;
  } else {
    return router.createUrlTree(['/inbox']);
  }
};