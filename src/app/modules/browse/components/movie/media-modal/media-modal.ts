import { BtnsService } from './../services/btns-service';
import { Component, input, output, signal, inject, OnDestroy, OnInit, PLATFORM_ID, ViewEncapsulation } from '@angular/core';
import {  ModalCard } from '../modal-card/modal-card';
import {  IMovie} from '../interfaces/imovie-response';
import { IEpisode, ISeason, ITvshow } from '../interfaces/itvshow-response';
import { StorageService } from '../../../../shared/services/storageService/storage-service';
import { MediaService } from '../services/media-service';
import { isPlatformBrowser } from '@angular/common';
import { PlayBtn } from '../play-btn/play-btn';
import { Router } from '@angular/router';
import { Episode } from '../../../../Admin/Interfaces/admin.modal';
import { EpisodesCard } from "../episodes-card/episodes-card";
import { AddToListBtn } from "../add-to-list-btn/add-to-list-btn";

@Component({
  selector: 'app-media-modal',
  imports: [ModalCard, PlayBtn, EpisodesCard, AddToListBtn],
  templateUrl: './media-modal.html',
  styleUrl: './media-modal.css',
  encapsulation:ViewEncapsulation.None
})
export class Modal implements OnDestroy, OnInit {
  private platformId = inject(PLATFORM_ID);
  private router = inject(Router);
  storageService = inject(StorageService);
  btnsService = inject(BtnsService);
  mediaService = inject(MediaService);
  isMuted = true;
  tragetMediaData = signal<IMovie|ITvshow|null>(null)
  genreData =signal<IMovie[]|ITvshow[]|null>(null)
  selectedSeason = 1; 

  showSeasonDropdown = false;
  showVideo = signal<boolean>(false);
  videoElement?: HTMLVideoElement;
  Mediaseasons = signal<ISeason[]| null>(null)
  Episodes =signal<IEpisode[] | null>(null);
  
  // ✨ الكود الجديد للـ Show More/Less
  showAllEpisodes = false;
  maxEpisodesToShow = 10;
          
  closeModal = output<boolean>();

  ngOnInit() {
    const targetMediaId =this.storageService.getModalInfo?.mediaId as string
    const mediaType = Number(this.storageService.getModalInfo?.mediaType ?? 1);
    const genreId =this.storageService.getModalInfo?.genreId as string
    
    // console.log('id from mooooooooodal' , targetMediaId);
    // console.log('type from mooooooooodal' , mediaType);
    // console.log('Genreeeeeee from mooooooooodal' , genreId);
    
    if (isPlatformBrowser(this.platformId)) {
      document.body.style.overflow = 'hidden';
    }

    this.getTargetMedia(targetMediaId as string , mediaType  ,genreId as string)

    setTimeout(() => {
      this.showVideo.set(true);

      setTimeout(() => {
        this.videoElement = document.querySelector('.trailer-video') as HTMLVideoElement;
        if (this.videoElement) {
          this.videoElement.muted = this.isMuted;
          this.videoElement.play().catch((error) => {
            console.log('Video playback failed:', error);
          });

          this.videoElement.addEventListener('ended', () => {
            this.showVideo.set(false);
          });
        }
      }, 100);
    }, 2000);

    this.getTargetMedia(targetMediaId, mediaType, genreId);
  }
onBackdropClick(event: Event) {
  // تشيك إن الـ click كان على الـ backdrop مش على المحتوى جواه
  if (event.target === event.currentTarget) {
    this.closeModal.emit(false);
    
    if (isPlatformBrowser(this.platformId)) {
      document.body.style.overflow = 'auto';
      this.storageService.removeModalInfo();
    }
  }
}
  onCloseModal(event:Event) {
    event.stopPropagation()
     event.preventDefault();
    this.closeModal.emit(false);

    // تحقق إنك في الـ browser قبل ما تستخدم document
    if (isPlatformBrowser(this.platformId)) {
      document.body.style.overflow = 'auto';
      this.storageService.removeModalInfo();
    }
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.videoElement) {
      this.videoElement.muted = this.isMuted;
    }
  }

  onPlayBtnClicked(movie:IMovie | ITvshow | null){
    const id =movie?.Id
    const type = movie?.Type
    console.log("play btn clicked" , id , type);
    this.router.navigate(['/media-play' , movie?.Id , movie?.Type],{
      state:{id , type}
    })
  }

  getTargetMedia(id:string , type:number , genreId:string){
    console.log('genreId',genreId);
      if (!genreId || genreId === "Not found") {
    console.warn("⚠️ genreId is invalid, skipping genre API request");
    return;    
  }
    if (type===1) {
      // console.log('hhhhhhhhhhhhhhhhhhhhhhhhh',id,type,genreId);
      
      this.getTvshowById(id);
    
        
        this.getGenreTvshow(genreId);
      
    } else if (type === 0) {
      this.getMovieById(id);
      this.getGenreMovies(genreId)
    }
  }

  getMovieById(id: string) {
    this.mediaService.getMovieById(id).subscribe({
      next: (res) => {
        // console.log('from modal movie ');
        this.tragetMediaData.set(res.Data);
        console.log('modal tragetMediaData',this.tragetMediaData());
      },
      error: (err) => {
        console.log('err', err);
      },
    });
  }

  getGenreMovies(id:string ){
    this.mediaService.getMoviesByGenreId(id).subscribe({
      next: (res) => {
        // console.log(res);
        
        const Data = res.Data.MediaData;
        console.log('genereMovies data from modal', Data);
        this.genreData.set(Data);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  getTvshowById(genreId: string) {
    this.mediaService.getTvShowById(genreId).subscribe({
      next: (res) => {
        // console.log('success from modal tvshow getted' , res);
        this.tragetMediaData.set(res.Data);
        console.log('modal target media',this.tragetMediaData());
        
        const seasons = res.Data.Seasons!;
        this.Mediaseasons.set(seasons);
        this.Episodes.set(seasons[0].Episodes)
        // console.log('the season 1 episoooooodes',this.Episodes());
      },
      error: (err) => {
        console.log('err', err);
      },
    });
  }
  getGenreTvshow(genreId: string) {
    this.mediaService.getTvShowsByGenreId(genreId).subscribe({
      next: (res) => {
        this.genreData.set(res.Data.MediaData);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  selectSeason(seasonNumber: number) {
    this.selectedSeason = seasonNumber;
    // console.log('seeeeeeeason number',seasonNumber);
    this.Episodes.set(
      this.Mediaseasons()?.[seasonNumber - 1]?.Episodes ?? []
    )
    this.showSeasonDropdown = false;
    this.showAllEpisodes = false; 
    console.log(this.Episodes());
  }

  toggleSeasonDropdown() {
    this.showSeasonDropdown = !this.showSeasonDropdown;
  }

  
  toggleShowAllEpisodes() {
    this.showAllEpisodes = !this.showAllEpisodes;
  }

  getDisplayedEpisodes(): IEpisode[] {
    const episodes = this.Episodes();
    if (!episodes || episodes.length === 0) {
      return [];
    }
    
    if (this.showAllEpisodes || episodes.length <= this.maxEpisodesToShow) {
      return episodes;
    }
    
    return episodes.slice(0, this.maxEpisodesToShow);
  }

  shouldShowMoreButton(): boolean {
    const episodes = this.Episodes();
    return episodes ? episodes.length > this.maxEpisodesToShow : false;
  }

  ngOnDestroy() {
    document.body.style.overflow = 'auto';
    if (isPlatformBrowser(this.platformId)) {
      document.body.style.overflow = 'auto';
    }

    if (this.videoElement) {
      this.videoElement.pause();
      this.videoElement.src = '';
      this.videoElement = undefined;
    }
    this.storageService.removeModalInfo();
  }
}
