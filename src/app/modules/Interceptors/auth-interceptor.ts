import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../Auth/services/auth';
import { StorageService } from '../shared/services/storageService/storage-service';
import { catchError, throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const authService = inject(AuthService);
  const storage = inject(StorageService);
  const token = storage.accessToken;
  let clonedReq = req;
  if (token) {
    clonedReq = req.clone({
      headers: req.headers.set('Authorization', `Bearer ${token}`),
    });
  }
  return next(clonedReq).pipe(
    catchError((error) => {
      if (error.status === 401) {
        // authService.logout();
        // router.navigate(['/login']);
      }
      return throwError(() => error);
    })
  );
};
