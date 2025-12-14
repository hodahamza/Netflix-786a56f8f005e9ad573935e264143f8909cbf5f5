import { Injectable, signal, inject } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { StorageService } from '../storageService/storage-service'; // عدّل الـ path حسب مكان الـ file

@Injectable({
  providedIn: 'root'
})
export class PreviousRouteService {
  private _previousUrl = signal<string>('');
  private _currentUrl = '';
  private readonly STORAGE_KEY = 'previousUrl';
  private storageService = inject(StorageService);
  private router = inject(Router);

  constructor() {
    // استرجاع الـ previous URL من localStorage عند بداية التشغيل
    const savedPreviousUrl = this.storageService.getPrevRoute(this.STORAGE_KEY);
    if (savedPreviousUrl) {
      this._previousUrl.set(savedPreviousUrl);
      console.log('Restored previous URL from storage:', savedPreviousUrl);
    }

 this.router.events
  .pipe(filter(e => e instanceof NavigationEnd))
  .subscribe((event: any) => {
    const newUrl = event.urlAfterRedirects;

    // شيل الـ query params
    const newPath = newUrl.split('?')[0];
    const currentPath = this._currentUrl.split('?')[0];

    // ✅ حل: اسمح بالتحديث لو الـ path مختلف تماماً (حتى لو parent/child)
    // بس لو **نفس الـ exact path** → متحدثش
    if (newPath === currentPath) {
      console.log('Same exact path — previous NOT updated');
      return;
    }

    // ✅ تحديث previousUrl
    if (this._currentUrl) {
      this._previousUrl.set(this._currentUrl);
      this.storageService.savePrevRoute(this.STORAGE_KEY, this._currentUrl);
    }

    this._currentUrl = newUrl;

    console.log('PREV =', this._previousUrl());
    console.log('CURR =', this._currentUrl);
  });
  }

  // للحصول على القيمة مباشرة
  public getPreviousUrl(): string {
    const prevUrl = this._previousUrl();
    // لو فاضي، ارجع home كـ default
    return prevUrl || '/layout/home';
  }

  // كـ Signal للتابعين
  public previousUrlSignal() {
    return this._previousUrl;
  }

  // Method لمسح الـ storage (optional)
  public clearPreviousUrl(): void {
    this._previousUrl.set('');
    this.storageService.removePrevRoute(this.STORAGE_KEY);
  }
}