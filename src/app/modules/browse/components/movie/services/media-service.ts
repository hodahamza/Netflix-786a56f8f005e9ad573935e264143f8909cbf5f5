import { computed, inject, Injectable, signal } from '@angular/core';

import { environment } from '../../../../../../environments/enviroment';
import { HttpClient, HttpParams } from '@angular/common/http';
import { IMediaData, IMovie, IMovieResponse } from '../interfaces/imovie-response';
import { IGenreMoviesResponse } from '../interfaces/igenre-movies-response';
import {  ITvshow, ITvshowResponse } from '../interfaces/itvshow-response';
import { IGenreTvResponse } from '../interfaces/igenre-tvshow-response';
import { IAllMediaResponse } from '../interfaces/iall-media-response';
import { AllMoviesResponse } from '../interfaces/all-movies-response';
import { AllTvShowsResponse } from '../interfaces/all-tv-shows-response';
import { IGenreResponse } from '../interfaces/igenre';
import { tap } from 'rxjs';
import { StorageService } from '../../../../shared/services/storageService/storage-service';

@Injectable({
  providedIn: 'root',
})
export class MediaService {
  private BASE_URL = environment.apiUrl;
  private httpClient = inject(HttpClient);
  defultVedio = signal<IMovie | ITvshow|null>(null)
  allMediaData = signal<(IMovie| ITvshow)[] | null>(null);
  wishListMediaIds =signal<string[]|null>(null);
   storageService  = inject(StorageService)
  profileId = signal<string|null>(this.storageService.getProfileId())
 params = computed(() => {
  return new HttpParams().set('profileId', this.profileId() ?? '');
});
constructor(){

}
   // ? All media EndPoints
  // getAllMedia() {
  //   this.httpClient.get<IAllMediaResponse>(`${this.BASE_URL}Browse/all`).subscribe({
  //     next: (res) => {
  //       const MoviesData = res.Data[0].Movies;
  //       const tvShowsData = res.Data[0].TvShows;
  //       const allMedia: (IMovie| ITvshowData)[] = [...MoviesData, ...tvShowsData];
  //       this.allMediaData.set(allMedia);
  //     },
  //   });
  // }
  getAllMedia(){
   return this.httpClient.get<IAllMediaResponse>(`${this.BASE_URL}Browse/all`)
  }
  //  ?=================================> movies End point <=============================================
  // * get  Movies By id
  getMovieById(id: string) {
    return this.httpClient.get<IMovieResponse>(`${this.BASE_URL}Movie/${id}`);
  }
  // * get  Movies By Genre
  getMoviesByGenreId(genreId: string) {
    return this.httpClient.get<IGenreMoviesResponse>(`${this.BASE_URL}Movie/genre/${genreId}?page=1&pageSize=40`);
  }

  // * get All Movies
  getAllMovies() {
    return this.httpClient.get<AllMoviesResponse>(`${this.BASE_URL}Movie/allmovies`, { params: this.params() });
  }

  // * get All featured Movies
  getFeaturedMovies(){
    return this.httpClient.get<AllMoviesResponse>(`${this.BASE_URL}Movie/featured?limit=20&profileId=${this.profileId()}`);
  }

  //  ?=================================> TV Showws End point <=============================================
  getAllTvShows(){
    return this.httpClient.get<AllTvShowsResponse>(`${this.BASE_URL}TvShows/allshows`, { params: this.params() });
  }

  getTvShowById(id: string) {
    return this.httpClient.get<ITvshowResponse>(`${this.BASE_URL}TvShows/${id}`);
  }

  getTvShowsByGenreId(id: string) {
    return this.httpClient.get<IGenreTvResponse>(`${this.BASE_URL}TvShows/genre/${id}`);
  }
  getFeaturedTvShows() {
    return this.httpClient.get<AllTvShowsResponse>(`${this.BASE_URL}TvShows/featured?limit=15&profileId=${this.profileId()}`);
  }
   //  ?=================================> Get Genres <=============================================
   getGenres(){
    return this.httpClient.get<IGenreResponse>(`${this.BASE_URL}Genre`)
   }

  // * search EndPoint
  searchMedia(query: string = '', lan:string = 'en'   ) {
    return this.httpClient.post<IAllMediaResponse>(`${this.BASE_URL}Browse/search-all`, { 
      SearchTerm: query ,
      Language:lan
    });
  }

  // * my list EndPoint
   addToMyList(profileId:string , mediaId:string , mediaType : number ){
    const reqBody = {
      ProfileId:profileId,
      ContentId:mediaId,
      ContentType:mediaType
    }
    console.log("from service add to list " , reqBody);
    
    return this.httpClient.post(`${this.BASE_URL}WatchList/AddToWatchlist`, reqBody)
    
   }
   removeFromMyList(profileId: string , mediaId:string){
    return this.httpClient.delete(`${this.BASE_URL}WatchList/RemoveFromWatchlist/?profileId=${profileId}&contentId=${mediaId}`)
   }
   getMyList(profileId:string){
    this.profileId.set(profileId)
    return this.httpClient.get<IAllMediaResponse>(`${this.BASE_URL}WatchList/GetUserWatchlist`,{params:this.params()})
.pipe(
      tap((res)=>{
        let tvShowsIds :string[]=[]
        let moviesIds : string[] = []
       tvShowsIds = res.Data.TvShows.map((m)=>m.Id)
        moviesIds = res.Data.Movies.map((m)=>m.Id)
       let allWishlistIds = [...tvShowsIds , ...moviesIds]
       console.log('from my list services all ids',allWishlistIds)
      this.wishListMediaIds.set(allWishlistIds)
       
      })
    )
   }
   

  // ? filteration method

  filterByGenre<T extends IMovie| ITvshow>(array: T[], genreName: string): T[] {
 
   const filtered = array.filter((media) =>
      media.GenresNames.some((genre) => genre.Name.toLowerCase() === genreName.toLowerCase())
    );
    // console.log("filtred" , filtered);
    return filtered
    
  }
   filterRandomMedia<T>(array: T[]): T | undefined {
  if (!array.length) return undefined; // لو الأراي فاضية
  const randomIndex = Math.floor(Math.random() * array.length);
  return array[randomIndex];
}
  
  filterRandomMedias(movies: any[], count: number) {
    const shuffled = [...movies];

    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled.slice(0, count);
  }
}


// .pipe(
//       tap((res)=>{
//         let tvShowsIds :string[]=[]
//         let moviesIds : string[] = []
//        tvShowsIds = res.Data.TvShows.map((m)=>m.Id)
//         moviesIds = res.Data.Movies.map((m)=>m.Id)
//        let allWishlistIds = [...tvShowsIds , ...moviesIds]
//        console.log('from my list services all ids',allWishlistIds)
//       this.wishListMediaIds.set(allWishlistIds)
       
//       })
//     )