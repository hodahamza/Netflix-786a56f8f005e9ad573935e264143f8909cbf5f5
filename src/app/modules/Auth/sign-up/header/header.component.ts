import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { StorageService } from '../../../shared/services/storageService/storage-service';

@Component({
  selector: 'lib-signupheader',
  imports: [RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  storageservice = inject(StorageService);
  router = inject(Router);
  userToken!: string;

  ngOnInit(): void {
    this.userToken = this.storageservice.accessToken ?? '';
  }

  signOut() {
    this.storageservice.clearStorage();
    this.router.navigate(['/']);
  }
}
