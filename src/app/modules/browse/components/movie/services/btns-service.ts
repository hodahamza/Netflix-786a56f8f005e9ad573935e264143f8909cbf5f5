import { inject, Injectable, signal } from '@angular/core';
import { StorageService } from '../../../../shared/services/storageService/storage-service';

@Injectable({
  providedIn: 'root',
})
export class BtnsService {
  storageService = inject(StorageService)
  isOpneModal =signal<boolean>(false)
  modalMediaInfo = signal<{id:string , type:number , genreId:string}|null>(null);

  updateModalMediaInfo(id:string, type:number , genreId:string , isOpneModal:boolean){
    this.isOpneModal.set(isOpneModal)
     const infoObj = {id,type,genreId}
     this.modalMediaInfo.set(infoObj);
     this.storageService.saveModalData(id ,isOpneModal ,type , genreId )
     console.log(this.modalMediaInfo());
     

  }
  // ? played vedio info

  upadatePlayMediaInfo(id:string){
    // ?set in localstorage using storage service
  }
  
  
}
