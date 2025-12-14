import { Injectable, OnInit, signal, computed, effect, inject } from '@angular/core';
import { StorageService } from '../../../../shared/services/storageService/storage-service';

@Injectable({
  providedIn: 'root',
})
export class GenreService implements OnInit {
  storageService = inject(StorageService);
genreId = signal<string | null>(null);

  constructor() {

  }

 
     ngOnInit(): void {
      console.log('from grnre service',this.genreId());
  }

}
