import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StorageService } from '../../shared/services/storageService/storage-service';

@Component({
  selector: 'app-security',
  imports: [RouterLink],
  templateUrl: './security.html',
  styleUrl: './security.css',
})
export class Security {
  private storageSevice = inject(StorageService);
  email!: string;
  ngOnInit(): void {
    this.email = this.storageSevice.getEmail;
  }
}
