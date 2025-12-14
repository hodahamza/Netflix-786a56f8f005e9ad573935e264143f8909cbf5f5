import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Loader {
  loading = signal(false);

  show() {
    console.log('struujsiajkdkjkjdakljdklhoda');
    
    this.loading.set(true);
  }
  hide() {
    this.loading.set(false);
  }
}
