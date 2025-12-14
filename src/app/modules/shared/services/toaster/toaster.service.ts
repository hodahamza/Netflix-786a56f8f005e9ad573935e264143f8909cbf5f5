import { Injectable, signal } from '@angular/core';

export interface toastMessage {
  type: 'success' | 'error';
  message: string;
}

@Injectable({
  providedIn: 'root',
})
export class ToasterService {
  toast = signal<toastMessage | null>(null);

  success(message: string) {
    console.log(message);

    this.toast.set({ type: 'success', message });
    this.hideAfterDelay();
  }
  error(message: string) {
    this.toast.set({ type: 'error', message });
    this.hideAfterDelay();
  }
  clear() {
    this.toast.set(null);
  }
  private hideAfterDelay() {
    // setTimeout(() => this.toast.set(null), 30000);
  }
}
