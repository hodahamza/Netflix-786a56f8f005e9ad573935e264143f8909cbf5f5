import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class VerifyLockService {
   isShowVerifyProfileLock = signal<boolean>(false);
}
