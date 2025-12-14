import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { ToasterService } from '../shared/services/toaster/toaster.service';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';

export const errorInterceptorInterceptor: HttpInterceptorFn = (req, next) => {
  const toaster = inject(ToasterService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      console.log(error.error.Message);

      let message = 'somthing went wrong';
      if (error.error?.Message) {
        message = error.error.Message;
      } else if (error?.message) {
        message = error.error;
      }

      toaster.error(message);
      return throwError(() => error);
    })
  );
};
