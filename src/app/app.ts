import { Component, HostListener, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Login } from './modules/Auth/login/login';
import { LoaderComponent } from './modules/loader/loader';
import { Toaster } from './modules/shared/toaster/toaster';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, LoaderComponent, Toaster],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('Netflix');

  @HostListener('document:scroll', [])
  onDocumentScroll() {
    console.log('Scrolling Y:', document.scrollingElement!.scrollTop);
  }
}
