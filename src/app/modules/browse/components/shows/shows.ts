import { Component, DestroyRef, effect, inject, OnDestroy, OnInit, PLATFORM_ID, signal, untracked, WritableSignal } from '@angular/core';
import { Vedio } from "../movie/vedio/vedio";
import { Modal } from "../movie/media-modal/media-modal";
import { ITvshow} from '../movie/interfaces/itvshow-response';
import { StorageService } from '../../../shared/services/storageService/storage-service';
import { MediaService } from '../movie/services/media-service';
import { BtnsService } from '../movie/services/btns-service';
import { NavService } from '../navbar/nav-service';
import { TransferState, makeStateKey, StateKey } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { NavigationStart, Router } from '@angular/router';
import { GenreService } from '../movie/services/genre-service';
import { Swipper } from "../movie/swipper/swipper";
import { filter, switchMap, take } from 'rxjs';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { PreviousRouteService } from '../../../shared/services/previousRoute/previous-route-service';
import { VedioService } from '../movie/vedio/vedio-service';
import { IMovie } from '../movie/interfaces/imovie-response';
type GenreName =
  | 'Action'
  | 'Romance'
  | 'Crime'
  | 'Comedy'
  | 'Anime'
  | 'Drama'
  | 'Adventure'
  | 'Thriller'
  | 'Fantasy'
  | 'Family'
  | 'War'
  | 'Animation'
  | 'History'
  |'Western'
  ;
const TV_SHOWS_KEY: StateKey<ITvshow[]> = makeStateKey<ITvshow[]>('allTvShows');

@Component({
  selector: 'app-shows',
  imports: [Vedio,  Modal, Swipper],
  templateUrl: './shows.html',
  styleUrl: './shows.css',
})
export class Shows implements OnInit , OnDestroy{
  platformId = inject(PLATFORM_ID);
  btnsService = inject(BtnsService);
  navService = inject(NavService);
  mediaService = inject(MediaService);
  genreService = inject(GenreService)
  storageService = inject(StorageService);
  veioService = inject(VedioService);
    private destroyRef = inject(DestroyRef);
  // transferState = inject(TransferState);

  FilterationGenreId = this.genreService.genreId() || ''
    showModal = signal<boolean|undefined>(undefined)
    vedioData = signal<ITvshow|IMovie|null>(null)
   todaysTvShows= signal<ITvshow[]>([]);
   SuggestionTvShows = signal<ITvshow[]>([]);
    allTvShows= signal<ITvshow[]>([]);
    actionTvShows= signal<ITvshow[]>([]);
    romanticTvShows= signal<ITvshow[]>([]);
    crimeTvShows= signal<ITvshow[]>([]);
    comedyTvShows= signal<ITvshow[]>([]);
    animeTvShows= signal<ITvshow[]>([]);
    dramaTvShows= signal<ITvshow[]>([]);
    AdventureTvShows= signal<ITvshow[]>([]);
    thrillerTvShows= signal<ITvshow[]>([]);
    fantasyTvShows= signal<ITvshow[]>([]);
    familyTvShows= signal<ITvshow[]>([]);
    warrTvShows= signal<ITvshow[]>([]);
    hostoryShows= signal<ITvshow[]>([]);
    westernshows= signal<ITvshow[]>([]);

    genreSignals: Record<GenreName, WritableSignal<ITvshow[]>> = {



    Animation: this.animeTvShows,
    Action: this.actionTvShows,
    Romance: this.romanticTvShows,
    Crime: this.crimeTvShows,
    Comedy: this.comedyTvShows,
    Anime: this.animeTvShows,
    Drama: this.dramaTvShows,
    Adventure: this.AdventureTvShows,
    Thriller: this.thrillerTvShows,
    Fantasy: this.fantasyTvShows,
    Family: this.familyTvShows,
    War: this.warrTvShows,
    History: this.hostoryShows,
    Western:this.westernshows
  };


  constructor(private router :Router ,private prevRouteService: PreviousRouteService) {

  toObservable(this.genreService.genreId)
    .pipe(
      
      takeUntilDestroyed(this.destroyRef),
      
      filter(genreId => !!genreId),
      
      switchMap((genreId) =>{ 
        // console.log('genre changed' , genreId);
        
        return this.mediaService.getTvShowsByGenreId(genreId!)
      })
    )
    .subscribe({
      next: (res) => {
        // 🔹 الخطوة 5: لما الـ API يرد، حدّث الـ UI
        const Data = res.Data.MediaData;
        this.veioService.vedioData.set(this.mediaService.filterRandomMedia(Data)!);
        this.updateGenreMovies(res);
      },
      error: (err) => {
        console.error('getTvShowsByGenreId error', err);
      }
    });
  
  }


  ngOnInit(): void {
    console.log('Shows Component Init');
    this.navService.subHeaderTitle.set('Tv Shows');
      this.navService.isHomeNav.set(false);
      this.showModal = this.btnsService.isOpneModal;
      const modalInfo =this.storageService.getModalInfo
          // console.log('from TV Shows modal info',modalInfo);
              this.showModal.set(modalInfo?.showingModal)
   this.FilterationGenreId = this.storageService.getFilterGenreId
      // console.log("FilterationGenreId" , this.FilterationGenreId);
   

      if (this.FilterationGenreId.length===0) {
       this.getAllTvShows();
    }else{

      //  this.getAllTvShows();
         this.mediaService.getTvShowsByGenreId(this.FilterationGenreId).subscribe({
        next: (res) => {
          const data = res.Data.MediaData
          this.veioService.vedioData.set(this.mediaService.filterRandomMedia(data)!)

        
        this.todaysTvShows.set(this.mediaService.filterRandomMedias(data, 20));
        this.SuggestionTvShows.set(this.mediaService.filterRandomMedias(data.slice(-10), 20));
          // console.log('res', res);
          this.updateGenreMovies(res);
          
        },
      });
    }
    
  }

  updateGenreMovies(response: any) {
  const genre = response.Data.GenreName as GenreName;
  const movies = response.Data.MediaData;

  // console.log('from update ', genre);
  // console.log('from update ', movies);

   
    
    Object.values(this.genreSignals).forEach((sig) => sig.set([]));
    console.log(this.genreSignals[genre]);
    
    if (this.genreSignals[genre]) {
      // console.log('sss');
      
      this.genreSignals[genre].set(movies);
      // console.log('ayyyyyyyyyyyyy', this.genreSignals[genre]());
      // console.log(this.animeTvShows());
      
    } else {
      console.warn('Unknown genre from response:', genre);
    }
  ;
}
  onCloseModal() {
    this.showModal.set(false);
    this.btnsService.isOpneModal.set(false);
  }

  getAllTvShows() {
    this.mediaService.getAllTvShows().subscribe({
      next: (res) => {
        // console.log('All TvShows REs',res);
        const allTvShowsData = res.Data;
        // this.vedioData.set(allTvShowsData[0])
        this.veioService.vedioData.set(this.mediaService.filterRandomMedia(allTvShowsData)!)

        // this.veioService.vedioData.set(this.vedioData());
        
    
        
        this.todaysTvShows.set(this.mediaService.filterRandomMedias(allTvShowsData, 20));
          this.SuggestionTvShows.set(
          this.mediaService.filterRandomMedias(allTvShowsData.slice(-10), 20)
        );
        this.actionTvShows.set(this.mediaService.filterByGenre(allTvShowsData, 'Action'));
        this.romanticTvShows.set(this.mediaService.filterByGenre(allTvShowsData, 'Romance'));
        this.crimeTvShows.set(this.mediaService.filterByGenre(allTvShowsData, 'Crime'));
        this.comedyTvShows.set(this.mediaService.filterByGenre(allTvShowsData, 'Comedy'));
        this.animeTvShows.set(this.mediaService.filterByGenre(allTvShowsData, 'Animation'));
        this.AdventureTvShows.set(this.mediaService.filterByGenre(allTvShowsData, 'Adventure'));
        this.dramaTvShows.set(this.mediaService.filterByGenre(allTvShowsData, 'Drama'));
        this.thrillerTvShows.set(this.mediaService.filterByGenre(allTvShowsData, 'Thriller'));
        this.fantasyTvShows.set(this.mediaService.filterByGenre(allTvShowsData, 'Fantasy'));
        this.familyTvShows.set(this.mediaService.filterByGenre(allTvShowsData, 'Family'));
        this.warrTvShows.set(this.mediaService.filterByGenre(allTvShowsData, 'War'));
        this.hostoryShows.set(this.mediaService.filterByGenre(allTvShowsData, 'History'));
        this.westernshows.set(this.mediaService.filterByGenre(allTvShowsData, 'Western'));
      
        

  
        
      },
      error: (err) => {
        console.log(err);
      },
    });
  }






  ngOnDestroy(): void {
    console.log("ddestoroooooooy");
    
      this.storageService.removeSavedFilterId();
            this.storageService.removeModalInfo();
  }

}



  
  