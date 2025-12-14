
import { Component, inject, OnDestroy, OnInit, signal, ViewEncapsulation } from '@angular/core';
import { BtnsService } from '../../../movie/services/btns-service';
import { Modal } from "../../../movie/media-modal/media-modal";
import { IMovie } from '../../../movie/interfaces/imovie-response';
import { MediaService } from '../../../movie/services/media-service';
import { forkJoin } from 'rxjs';
import { ITvshow } from '../../../movie/interfaces/itvshow-response';
import { NavService } from '../../../navbar/nav-service';
import { Swipper } from "../../../movie/swipper/swipper";
import { MediaCard } from "../../../movie/media-card/media-card";
import { StorageService } from '../../../../../shared/services/storageService/storage-service';

@Component({
  selector: 'app-new-popular',
  imports: [Modal,  MediaCard],
  templateUrl: './new-popular.html',
  styleUrl: './new-popular.css',
  encapsulation:ViewEncapsulation.None
})
export class NewPopular implements OnInit , OnDestroy{


  btnsService = inject(BtnsService);
  mediaService =inject(MediaService);
  navService = inject(NavService);
  showModal = this.btnsService.isOpneModal;
  allMediaData = signal<(IMovie |ITvshow)[]>([]);
    private storageService = inject(StorageService);
  // groupedMedia: (IMovie |ITvshow)[][] = [];

     ngOnInit(): void {
      this.navService.isShowSubHeader.set(false)
      // this.showModal = this.btnsService.isOpneModal;
      const modalInfo = this.storageService.getModalInfo;
      console.log('from language', modalInfo);
      this.showModal.set(modalInfo?.showingModal);
      console.log('show modal', this.showModal());
      this.getNewAndPopular()
 
  }
   onCloseModal() {
    this.showModal.set(false);
    this.btnsService.isOpneModal.set(false);
      
  }
 onInfoBtnClicked(mediaObj: IMovie | ITvshow) {
    console.log('info button clicked');
    this.btnsService.isOpneModal.set(true);
    this.showModal.set(true);
    const id = mediaObj.Id;
    const type = mediaObj.Type;
    const genreId = mediaObj.GenresNames[0].Id;
    this.btnsService.updateModalMediaInfo(id, type, genreId, true);
  }
getNewAndPopular(){
  // this.mediaService.
  forkJoin({
    movies:this.mediaService.getFeaturedMovies(),
    TvShows:this.mediaService.getFeaturedTvShows()
  }).subscribe(({movies,TvShows})=>{
   const moviesData = movies.Data
   const TvShowsData = TvShows.Data
    const allData:(IMovie |ITvshow)[] = [...moviesData , ...TvShowsData]
    console.log(allData);
    this.allMediaData.set(allData)
    
    // this.groupedMedia = this.chunkMovies(allData);
    // console.log('grouped',this.groupedMedia);
    

  })
}
//   chunkMovies(movies: (IMovie |ITvshow)[], size: number = 6): (IMovie |ITvshow)[][] {
//   const result: (IMovie |ITvshow)[][] = [];

//   for (let i = 0; i < movies.length; i += size) {
//     result.push(movies.slice(i, i + size));
//   }

//   return result;
// }



  ngOnDestroy(): void {
   this.navService.isShowSubHeader.set(true)
  }
}
