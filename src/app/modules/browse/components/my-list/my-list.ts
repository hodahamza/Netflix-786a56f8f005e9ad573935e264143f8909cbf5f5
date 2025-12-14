import { TvShow } from './../../../Admin/Interfaces/admin.modal';
import { Component, inject, OnDestroy, OnInit, output, signal, ViewEncapsulation } from '@angular/core';
import { NavService } from '../navbar/nav-service';

import { IMediaData, IMovie } from '../movie/interfaces/imovie-response';
import { BtnsService } from '../movie/services/btns-service';
import { Modal } from "../movie/media-modal/media-modal";
import { MediaService } from '../movie/services/media-service';
import { StorageService } from '../../../shared/services/storageService/storage-service';
import { ITvshow } from '../movie/interfaces/itvshow-response';
import { MediaCard } from "../movie/media-card/media-card";

@Component({
  selector: 'app-my-list',
  imports: [Modal, MediaCard],
  templateUrl: './my-list.html',
  styleUrl: './my-list.css',
  encapsulation: ViewEncapsulation.None
})
export class MyList implements OnInit , OnDestroy{

  btnsService = inject(BtnsService);
  mediaService =inject(MediaService);
  navService = inject(NavService);
  storageService = inject(StorageService)
  showModal = this.btnsService.isOpneModal;
  allMediaData = signal<(IMovie |ITvshow)[]>([]);
 

 groupedMedia: IMediaData[][] = [];
 constructor(){
  
 }

ngOnInit() {
      this.navService.isShowSubHeader.set(false)
      this.showModal = this.btnsService.isOpneModal;
      const modalInfo = this.storageService.getModalInfo;
      console.log('from my list', modalInfo);
      this.showModal.set(modalInfo?.showingModal);
      console.log('show modal', this.showModal());
      const profileId =  this.storageService.getProfileId();
      console.log(profileId);
      
      if (profileId!==null) {
        console.log("tezak 7amra y tal3at");
        
        this.getMyListData(profileId)
      }
}


onInfoBtnClicked(mediaObj: IMovie | ITvshow) {
    // console.log('info button clicked');
    // this.btnsService.isOpneModal.set(true);
    // this.showModal.set(true);
    // const id = mediaObj.Id;
    // const type = mediaObj.Type;
    // const genreId = mediaObj.GenresNames[0].Id;
    // this.btnsService.updateModalMediaInfo(id, type, genreId, true);
    
  }

  addToListClicked(mediaId:string){
    console.log("frm my liiiiiiiiiiiiiiiiiiist" , mediaId);
   this.allMediaData.set( this.allMediaData().filter((media)=>media.Id!==mediaId));
  }
   onCloseModal() {
    this.showModal.set(false);
    this.btnsService.isOpneModal.set(false);
  }


  getMyListData(profileId:string){
    console.log('sss' , profileId);
    
    this.mediaService.getMyList(profileId).subscribe({
      next:(res)=>{
        console.log(res);
        const movies = res.Data.Movies
        const Tvshows = res.Data.TvShows
        const allMedia = [...movies , ...Tvshows]
        console.log('all media',allMedia);
        this.allMediaData.set(allMedia)
         console.log('signal',this.allMediaData());
        
      },
      error:(err)=>{
        console.log(err);
        
      }
    })

    
  }


  ngOnDestroy(): void {

  }


 
}

