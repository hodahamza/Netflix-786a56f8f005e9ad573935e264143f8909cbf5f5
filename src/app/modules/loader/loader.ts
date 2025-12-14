import { Component, computed, inject } from '@angular/core';
import { Loader } from '../Auth/services/loader';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-loader',
  imports: [CommonModule],
  template: `
    <div *ngIf="isloading()" class="loader-overlay">
      <div class="spinner"></div>
    </div>
  `,
  styleUrl: './loader.css',
})
export class LoaderComponent {
  private loader = inject(Loader);
  isloading = computed(() => this.loader.loading());
}
