import { ITvshow } from './../movie/interfaces/itvshow-response';
import { Component, effect, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { Modal } from "../movie/media-modal/media-modal";
import { IMovie } from '../movie/interfaces/imovie-response';
import { Vedio } from "../movie/vedio/vedio";
import { MediaService } from '../movie/services/media-service';
import { StorageService } from '../../../shared/services/storageService/storage-service';
import { BtnsService } from '../movie/services/btns-service';
import { NavService } from '../navbar/nav-service';
import { forkJoin } from 'rxjs';
import { Swipper } from "../movie/swipper/swipper";
import { VedioService } from '../movie/vedio/vedio-service';
import { Loader } from '../../../Auth/services/loader';

@Component({
  selector: 'app-home',
  imports: [Modal,  Vedio, Swipper],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit, OnDestroy {
  navService = inject(NavService);
  btnsService = inject(BtnsService);
  mediaService = inject(MediaService);
  storageService = inject(StorageService);
  veioService = inject(VedioService);
  loader =inject(Loader)

  showModal = this.btnsService.isOpneModal;
  targetMediaInfo :IMovie|ITvshow|null=null;
 

  defultMediaa = "hii"
  
  toDayMedia = signal<(IMovie | ITvshow)[] |null>(null);
  SuggestMedia = signal<(IMovie | ITvshow)[] |null>(null);
  randomMedia = signal<(IMovie | ITvshow)[] |null>(null);
  crimeMedia = signal<(IMovie | ITvshow)[] |null>(null);
  comedyMedia = signal<(IMovie | ITvshow)[] |null>(null);
  animeMedia = signal<(IMovie | ITvshow)[] |null>(null);
  dramaMedia = signal<(IMovie | ITvshow)[] |null>(null);
  AdventureMedia = signal<(IMovie | ITvshow)[] |null>(null);
  warrMedia = signal<(IMovie | ITvshow)[] |null>(null);
  hostoryMedia= signal<(IMovie | ITvshow)[] |null>(null);
  thrillerMedia = signal<(IMovie | ITvshow)[] |null>(null);
  fantasyMedia= signal<(IMovie | ITvshow)[] |null>(null);
  familyMedia = signal<(IMovie | ITvshow)[] |null>(null);
 
  actionMovies= signal<IMovie[] |null>(null);
  romanticTvShows= signal<ITvshow[] |null>(null);

  // tvShows :ITvshow[] = []



  ngOnInit(): void {
  
    
   
    this.showModal.set(this.storageService.modalInfo?.showingModal ?? false);
    this.navService.isHomeNav.set(true);
   

    // this.mediaService.getAllMedia()
    this.getAllMedia();
  }

  onShowModal(isOpening: boolean) {
    this.showModal.set(isOpening);
  }
  onCloseModal(isClosing: boolean) {
    this.btnsService.isOpneModal.set(false);
    this.showModal.set(false);
  }
  getAllMedia() {
    this.loader.show()
  forkJoin({
    movies: this.mediaService.getAllMovies() ,
    tvshows: this.mediaService.getAllTvShows()
  }).subscribe(({ movies, tvshows }) => {
    const moviesData:IMovie[]  =movies.Data
    const tvShowsData:ITvshow[]  =tvshows.Data
    const allMedia :(IMovie | ITvshow)[] = [...movies.Data, ...tvshows.Data];
    // console.log("allMedia" , allMedia);
    this.loader.show()
    // console.log('has genreeeeee' , this.hasGenre(allMedia , 'Thriller'));
    // console.log('has  num' , this.countGenre(allMedia , 'Thriller'));
    
    // this.vedioData.set(this.mediaService.filterRandomMedia(allMedia))
    this.veioService.vedioData.set(this.mediaService.filterRandomMedia(allMedia)!);
    
        this.toDayMedia.set(this.mediaService.filterRandomMedias(allMedia , 20));
              this.SuggestMedia.set(this.mediaService.filterRandomMedias(allMedia.slice(20) , 20) )
                    this.AdventureMedia.set(this.mediaService.filterByGenre(allMedia , 'Adventure'));
                    this.comedyMedia.set(this.mediaService.filterByGenre(allMedia , 'Comedy'));
                    this.animeMedia.set(this.mediaService.filterByGenre(allMedia , 'Animation'));
                    this.dramaMedia.set(this.mediaService.filterByGenre(allMedia , 'Drama'));
                    this.crimeMedia.set(this.mediaService.filterByGenre(allMedia , 'Crime'));
                    this.actionMovies.set(this.mediaService.filterByGenre(moviesData  , 'Action'));
                    this.romanticTvShows.set(this.mediaService.filterByGenre(tvShowsData , 'Romance'));
                    this.familyMedia.set(this.mediaService.filterByGenre(tvShowsData , 'Family'));
                    this.fantasyMedia.set(this.mediaService.filterByGenre(tvShowsData , 'Fantasy'));
                    this.warrMedia.set(this.mediaService.filterByGenre(tvShowsData , 'War'));
                    this.hostoryMedia.set(this.mediaService.filterByGenre(tvShowsData , 'History'));
                    this.thrillerMedia.set(this.mediaService.filterByGenre(tvShowsData , 'Thriller'));
                    setTimeout(()=>{

                      this.loader.hide()
                    },2000)
  
    });
  }


  hasGenre(allMedia: (IMovie | ITvshow)[], genreName: string): boolean {
  
  return allMedia.some(media =>
    media.GenresNames.some(genre =>
      genre.Name.toLowerCase() === genreName.toLowerCase()
    )
  );

}

// countGenre(allMedia: (IMovie | ITvshow)[], genreName: string): number {
//   return allMedia.filter(media =>
//     media.GenresNames.some(genre =>
//       genre.Name.toLowerCase() === genreName.toLowerCase()
//     )
//   ).length;
// }
  ngOnDestroy(): void {
    this.navService.isHomeNav.set(false);
  }
}


