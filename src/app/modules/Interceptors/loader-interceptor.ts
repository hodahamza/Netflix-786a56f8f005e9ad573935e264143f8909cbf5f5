import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Loader } from '../Auth/services/loader';
import { catchError, finalize, throwError } from 'rxjs';

export const loaderInterceptor: HttpInterceptorFn = (req, next) => {
  const loader = inject(Loader);
  loader.show();
  console.log(loader.loading());

  return next(req).pipe(
    finalize(() => {
      loader.hide();
    }),
    catchError((error: HttpErrorResponse) => {
      loader.hide();
      return throwError(() => error);
    })
  );
};
