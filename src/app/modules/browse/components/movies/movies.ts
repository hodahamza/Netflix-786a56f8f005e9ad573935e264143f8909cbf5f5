import { Component, DestroyRef, effect, HostListener, inject, OnDestroy, OnInit, PLATFORM_ID, signal, untracked, WritableSignal } from '@angular/core';
import { Modal } from '../movie/media-modal/media-modal';
import { StorageService } from '../../../shared/services/storageService/storage-service';
import { BtnsService } from '../movie/services/btns-service';
import { MediaService } from '../movie/services/media-service';
import { Vedio } from '../movie/vedio/vedio';
import { NavService } from '../navbar/nav-service';
import { IMovie } from '../movie/interfaces/imovie-response';
import { isPlatformBrowser } from '@angular/common';
import { GenreService } from '../movie/services/genre-service';
import { NavigationStart, Router } from '@angular/router';
import { Swipper } from "../movie/swipper/swipper";
import { filter, switchMap, take } from 'rxjs';
import { IGenreMoviesResponse } from '../movie/interfaces/igenre-movies-response';
import { toObservable, takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { VedioService } from '../movie/vedio/vedio-service';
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
  | 'History';
@Component({
  selector: 'app-movies',
  imports: [Modal, Vedio,  Swipper],
  templateUrl: './movies.html',
  styleUrl: './movies.css',
})
export class Movies implements OnInit , OnDestroy  {
  platformId = inject(PLATFORM_ID);
  btnsService = inject(BtnsService);
  navService = inject(NavService);
  genreService = inject(GenreService);
  mediaService = inject(MediaService);
  storageService = inject(StorageService);
  veioService = inject(VedioService);
  
  private destroyRef = inject(DestroyRef);
  FilterationGenreId = ''

  showModal = signal<boolean|undefined>(undefined)
  

  vedioData = signal<IMovie | null | undefined>(null);
  todaysMovies = signal<IMovie[]>([]);
  SuggestionMovies = signal<IMovie[]>([]);
  allMovies = signal<IMovie[]>([]);
  actionMovies = signal<IMovie[]>([]);
  romanticMovies = signal<IMovie[]>([]);
  crimeMovies = signal<IMovie[]>([]);
  comedyMovies = signal<IMovie[]>([]);
  animeMovies = signal<IMovie[]>([]);
  dramaMovies = signal<IMovie[]>([]);
  AdventureMovies = signal<IMovie[]>([]);
  thrillerMovies = signal<IMovie[]>([]);
  fantasyMovies = signal<IMovie[]>([]);
  familyMovies = signal<IMovie[]>([]);
  warrMovies = signal<IMovie[]>([]);
  hostoryMovies = signal<IMovie[]>([]);

  genreSignals: Record<GenreName, WritableSignal<IMovie[]>> = {
    Action: this.actionMovies,
    Romance: this.romanticMovies,
    Crime: this.crimeMovies,
    Comedy: this.comedyMovies,
    Anime: this.animeMovies,
    Drama: this.dramaMovies,
    Adventure: this.AdventureMovies,
    Thriller: this.thrillerMovies,
    Fantasy: this.fantasyMovies,
    Family: this.familyMovies,
    War: this.warrMovies,
    History: this.hostoryMovies,
    Animation: this.animeMovies,
  };



  constructor(private router: Router) {
 
  
    toObservable(this.genreService.genreId)
    .pipe(
       
      takeUntilDestroyed(this.destroyRef),
      filter(genreId => !!genreId),
      switchMap((genreId) =>{ 
        console.log('genre changed' , genreId);
        
        return this.mediaService.getMoviesByGenreId(genreId!)
      }   
    )
    )
    .subscribe({
      next: (res) => {
        console.log('res', res);
        const Data = res.Data.MediaData;
        this.veioService.vedioData.set(this.mediaService.filterRandomMedia(Data)!);
        this.updateGenreMovies(res);
      },
      error: (err) => {
        console.error('getMoviesByGenreId error', err);
      }
    });

    
  }
  
   ngOnInit(): void {
    this.navService.isHomeNav.set(false);
    this.navService.subHeaderTitle.set('Movies');
    const profileId = this.storageService.getProfileId()
    // console.log(profileId);
    
    // this.showModal.set(this.storageService.getModalInfo?.showingModal ?? false);
    this.showModal = this.btnsService.isOpneModal
    const modalInfo =this.storageService.getModalInfo
    // console.log('from movies',modalInfo);
    this.showModal.set(modalInfo?.showingModal)
    // console.log("sooooooow modal " , this.showModal);
    
      this.FilterationGenreId = this.storageService.getFilterGenreId
      // console.log("ffff" , this.FilterationGenreId);
      
      
    
   
    
    if (this.FilterationGenreId.length===0) {
       this.getAllMovies();
    }
    else{
      // this.getAllMovies();
         this.mediaService.getMoviesByGenreId(this.FilterationGenreId).subscribe({
        next: (res) => {
          const Data = res.Data.MediaData
                  this.veioService.vedioData.set(this.mediaService.filterRandomMedia(Data)!);
        this.todaysMovies.set(this.mediaService.filterRandomMedias(res.Data.MediaData, 20));
        this.SuggestionMovies.set(this.mediaService.filterRandomMedias(res.Data.MediaData.slice(-10), 20));
          // console.log('res', res);
          this.updateGenreMovies(res);
          
        },
      });
   
    }
   
   
  }

    getWishListItems(profileId:string){
    this.mediaService.getMyList(profileId)
  }
  updateGenreMovies(response: IGenreMoviesResponse) {
    const genre = response.Data.GenreName as GenreName;
    const movies = response.Data.MediaData;
    // console.log('from update movie ', genre);
    // console.log('from update movie', movies);


      Object.values(this.genreSignals).forEach((sig) => sig.set([]));
        this.todaysMovies.set(this.mediaService.filterRandomMedias(response.Data.MediaData, 20));
        this.SuggestionMovies.set(
          this.mediaService.filterRandomMedias(response.Data.MediaData.slice(-10), 20)
        );
      if (this.genreSignals[genre]) {
        this.genreSignals[genre].set(movies);
        //  console.log('ayyyyyyyyyyyyy', this.genreSignals[genre]());
      }else{
          // console.warn('Unknown genre from response:', genre);
      }

    
    
    
    
   
  }
  onCloseModal() {
    this.showModal.set(false);
    this.btnsService.isOpneModal.set(false);
  }

 
  getAllMovies() {
    this.mediaService.getAllMovies().subscribe({
      next: (res) => {
    
        const allMoviesData = res.Data;
        this.allMovies.set(allMoviesData);
                this.veioService.vedioData.set(this.mediaService.filterRandomMedia(allMoviesData)!)

         this.vedioData.set(this.mediaService.filterRandomMedia(allMoviesData))
        // this.vedioData.set(allMoviesData[0])
        // this.mediaService.defultVedio.set(allMoviesData[0]);
  
        this.todaysMovies.set(this.mediaService.filterRandomMedias(allMoviesData, 20));
        this.SuggestionMovies.set(
          this.mediaService.filterRandomMedias(allMoviesData.slice(-10), 20)
        );
        this.actionMovies.set(this.mediaService.filterByGenre(allMoviesData, 'Action'));
        this.romanticMovies.set(this.mediaService.filterByGenre(allMoviesData, 'Romance'));
        this.crimeMovies.set(this.mediaService.filterByGenre(allMoviesData, 'Crime'));
        this.comedyMovies.set(this.mediaService.filterByGenre(allMoviesData, 'Comedy'));
        this.animeMovies.set(this.mediaService.filterByGenre(allMoviesData, 'Animation'));
        this.AdventureMovies.set(this.mediaService.filterByGenre(allMoviesData, 'Adventure'));
        this.dramaMovies.set(this.mediaService.filterByGenre(allMoviesData, 'Drama'));
        this.thrillerMovies.set(this.mediaService.filterByGenre(allMoviesData, 'Thriller'));
        this.familyMovies.set(this.mediaService.filterByGenre(allMoviesData, 'Family'));
        this.warrMovies.set(this.mediaService.filterByGenre(allMoviesData, 'War'));
        this.hostoryMovies.set(this.mediaService.filterByGenre(allMoviesData, 'History'));
        this.fantasyMovies.set(this.mediaService.filterByGenre(allMoviesData, 'Fantasy'));
      
      },
      error: (err) => {
        console.log(err);
      },
    });
  }


  ngOnDestroy(): void {
    this.storageService.removeSavedFilterId();
        this.storageService.removeModalInfo();
  }
}
