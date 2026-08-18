// core/auth/refresh.interceptor.ts
import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, switchMap, throwError } from 'rxjs';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';


export const refreshInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  return next(req).pipe(
    catchError((err: HttpErrorResponse) => {
      // 401 = access token expiré, et on ne réessaie pas sur les endpoints d'auth eux-mêmes
      if (err.status === 401 && !req.url.includes('/token/')) {
        return auth.refresh().pipe(
          switchMap(() => {
            // Rejoue la requête originale avec le nouveau token
            const newToken = auth.accessToken();
            const retried = req.clone({
              setHeaders: { Authorization: `Bearer ${newToken}` },
            });
            return next(retried);
          }),
          catchError(refreshErr => {
            // Le refresh token est aussi invalide/expiré → déconnexion forcée
            auth.logout();
            router.navigate(['/auth']);
            return throwError(() => refreshErr);
          })
        );
      }
      return throwError(() => err);
    })
  );
};