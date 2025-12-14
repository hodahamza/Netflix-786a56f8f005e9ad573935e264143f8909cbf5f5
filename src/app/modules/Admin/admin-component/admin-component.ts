import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { StorageService } from '../../shared/services/storageService/storage-service';

@Component({
  selector: 'app-admin-component',
  imports: [RouterOutlet, RouterLink, CommonModule],
  templateUrl: './admin-component.html',
  styleUrl: './admin-component.css',
})
export class AdminComponent {
  private storage = inject(StorageService);
  private router = inject(Router);
  settingsOpen = false;

  toggleSettings() {
    this.settingsOpen = !this.settingsOpen;
  }

  logout() {
    this.storage.clearStorage();
    this.router.navigateByUrl('');
  }
}
