import { Component, CUSTOM_ELEMENTS_SCHEMA, input, inject, OnInit, OnChanges, SimpleChanges, ViewEncapsulation, AfterViewInit, ElementRef, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { register } from 'swiper/element/bundle';
import { IMovie } from '../interfaces/imovie-response';
import { ITvshow } from '../interfaces/itvshow-response';
import { Router } from '@angular/router';
import { StorageService } from '../../../../shared/services/storageService/storage-service';
import { BtnsService } from '../services/btns-service';
import { InfoBtn } from "../info-btn/info-btn";
import { PlayBtn } from "../play-btn/play-btn";
import { AddToListBtn } from "../add-to-list-btn/add-to-list-btn";

@Component({
  selector: 'app-swipper',
  standalone: true,
  imports: [CommonModule, InfoBtn, PlayBtn, AddToListBtn],
  templateUrl: './swipper.html',
  styleUrl: './swipper.css',
  encapsulation: ViewEncapsulation.None,
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class Swipper implements OnInit, OnChanges, AfterViewInit {

  router = inject(Router);
  btnsService = inject(BtnsService);
  strageService = inject(StorageService);
  elementRef = inject(ElementRef);
  muted = true
  Genere_movies = input<(IMovie | ITvshow)[] | null>([]);
  @Input() swapperHeader: string = '';
  @Input() showNavigation: boolean = true;
  
  private hoveringCards = new Set<number>();
  private mutedVideos = new Set<number>();

  constructor() {
    register();
  }

  ngOnChanges(changes: SimpleChanges): void {
    // console.log(this.Genere_movies());
  }

  ngOnInit(): void {

  }

  ngAfterViewInit(): void {



    setTimeout(() => {
     if (this.showNavigation) { 
      this.setupNavigationButtons();
    }
      this.fixZIndexIssue();
      this.setupVideoHover();
    }, 100);
  }

  private setupVideoHover(): void {
    const allCards = document.querySelectorAll('.media-card');
    
    allCards.forEach((card) => {
      const video = card.querySelector('video') as HTMLVideoElement;
      let playPromise: Promise<void> | null = null;
      let isHovering = false;
      
      if (video) {
        video.preload = 'metadata';
        
        card.addEventListener('mouseenter', () => {
          isHovering = true;
          
          setTimeout(() => {
            if (isHovering) {
              playPromise = video.play();
              if (playPromise !== undefined) {
                playPromise.catch(err => {
                  console.log('Video autoplay prevented - this is normal on first page load');
                  video.muted = true;
                  video.play().catch(e => console.log('Silent play also failed'));
                });
              }
            }
          }, 100);
        });
        
        card.addEventListener('mouseleave', () => {
          isHovering = false;
          
          if (playPromise !== undefined && playPromise !== null) {
            playPromise.then(() => {
              if (!isHovering) {
                video.pause();
                video.currentTime = 0;
              }
            }).catch(err => {});
          } else {
            video.pause();
            video.currentTime = 0;
          }
        });
      }
    });
  }

  private setupNavigationButtons(): void {
    const allSwipers = document.querySelectorAll('.swapper');
    
    allSwipers.forEach((swiper) => {
      let hasClickedNext = false;
      
      swiper.classList.add('swiper-nav-hidden');
      
      setTimeout(() => {
        const swiperContainer = swiper.querySelector('swiper-container');
        
        if (swiperContainer) {
          this.checkIfNavigationNeeded(swiperContainer, swiper);
          
          swiperContainer.addEventListener('click', (e: Event) => {
            const target = e.target as HTMLElement;
            
            const composedPath = e.composedPath();
            const isNextButton = composedPath.some((el: any) => 
              el.classList?.contains('swiper-button-next') || 
              el.getAttribute?.('part')?.includes('button-next')
            );
            
            if (isNextButton && !hasClickedNext) {
              hasClickedNext = true;
              swiper.classList.add('show-prev-btn');
            }
          });
          
          swiperContainer.addEventListener('slidechange', () => {
            if (!hasClickedNext) {
              hasClickedNext = true;
              swiper.classList.add('show-prev-btn');
            }
          });
        }
      }, 300);
    });
    
    window.addEventListener('resize', () => {
      allSwipers.forEach((swiper) => {
        const swiperContainer = swiper.querySelector('swiper-container');
        if (swiperContainer) {
          this.checkIfNavigationNeeded(swiperContainer, swiper);
        }
      });
    });
  }

  private checkIfNavigationNeeded(swiperContainer: Element, swiper: Element): void {
    const slides = swiperContainer.querySelectorAll('swiper-slide');
    const totalSlides = slides.length;
    
    const windowWidth = window.innerWidth;
    let slidesPerView = 6;
    let slidesPerGroup = 6;
    
    if (windowWidth < 640) {
      slidesPerView = 2;
      slidesPerGroup = 2;
    } else if (windowWidth < 1024) {
      slidesPerView = 3;
      slidesPerGroup = 3;
    } else {
      slidesPerView = 6;
      slidesPerGroup = 6;
    }
    
    // Check if navigation is needed based on slidesPerGroup
    if (totalSlides <= slidesPerView) {
      swiper.classList.add('no-navigation-needed');
      const container = swiperContainer as HTMLElement;
      container.style.setProperty('--swiper-navigation-size', '0px');
      
      setTimeout(() => {
        const shadowRoot = container.shadowRoot;
        if (shadowRoot) {
          const prevBtn = shadowRoot.querySelector('.swiper-button-prev') as HTMLElement;
          const nextBtn = shadowRoot.querySelector('.swiper-button-next') as HTMLElement;
          if (prevBtn) {
            prevBtn.style.display = 'none';
            prevBtn.style.opacity = '0';
          }
          if (nextBtn) {
            nextBtn.style.display = 'none';
            nextBtn.style.opacity = '0';
          }
        }
      }, 100);
    } else {
      swiper.classList.remove('no-navigation-needed');
      const container = swiperContainer as HTMLElement;
      container.style.setProperty('--swiper-navigation-size', '15px');
      
      setTimeout(() => {
        const shadowRoot = container.shadowRoot;
        if (shadowRoot) {
          const prevBtn = shadowRoot.querySelector('.swiper-button-prev') as HTMLElement;
          const nextBtn = shadowRoot.querySelector('.swiper-button-next') as HTMLElement;
          if (prevBtn) {
            prevBtn.style.display = '';
            prevBtn.style.opacity = '';
          }
          if (nextBtn) {
            nextBtn.style.display = '';
            nextBtn.style.opacity = '';
          }
        }
      }, 100);
    }
  }

  private fixZIndexIssue(): void {
    const allSwipers = document.querySelectorAll('.swapper');
    
    allSwipers.forEach((swapper, index) => {
      const swiperContainer = swapper.querySelector('swiper-container');
      
      if (swiperContainer) {
        (swiperContainer as HTMLElement).style.position = 'relative';
        (swiperContainer as HTMLElement).style.isolation = 'auto';
        (swiperContainer as HTMLElement).style.zIndex = String(50 - index);
        
        const slides = swapper.querySelectorAll('swiper-slide');
        
        slides.forEach((slide: Element) => {
          const htmlSlide = slide as HTMLElement;
          
          htmlSlide.addEventListener('mouseenter', () => {
            htmlSlide.style.zIndex = '999999';
            htmlSlide.style.position = 'relative';
            
            if (swiperContainer) {
              (swiperContainer as HTMLElement).style.zIndex = '99999';
            }
            
            (swapper as HTMLElement).style.zIndex = '99999';
            (swapper as HTMLElement).style.position = 'relative';
          });
          
          htmlSlide.addEventListener('mouseleave', () => {
            htmlSlide.style.zIndex = '1';
            
            if (swiperContainer) {
              (swiperContainer as HTMLElement).style.zIndex = String(50 - index);
            }
            
            (swapper as HTMLElement).style.zIndex = 'auto';
          });
        });
      }
    });
  }

  onCardHover(index: number, isHovering: boolean): void {
    if (isHovering) {
      this.hoveringCards.add(index);
      this.mutedVideos.add(index);
    } else {
      this.hoveringCards.delete(index);
    }
  }

  isCardHovering(index: number): boolean {
    return this.hoveringCards.has(index);
  }

  onVideoEnded(index: number): void {
    this.hoveringCards.delete(index);
  }

  toggleMute(index: number, event: Event): void {
    event.stopPropagation();
    
    if (this.mutedVideos.has(index)) {
      this.mutedVideos.delete(index);
    } else {
      this.mutedVideos.add(index);
    }
    
    const cards = document.querySelectorAll('.media-card');
    const card = cards[index] as HTMLElement;
    if (card) {
      const video = card.querySelector('video') as HTMLVideoElement;
      if (video) {
        video.muted = this.mutedVideos.has(index);
      }
    }
  }

  isVideoMuted(index: number): boolean {
    return this.mutedVideos.has(index);
  }

  // onPlayBtnClicked(movie: IMovie | ITvshow) {
  //   console.log('from modal-card play btn clicked');
  //   const id = movie?.Id;
  //   const type = movie?.Type;
  //   console.log('play btn clicked');
  //   this.router.navigate(['/media-play'], {
  //     state: { id, type },
  //   });
  // }

  onAddToListClicked(id: string) {
  }

  onInfoButtonClick(mediaObj: IMovie | ITvshow) {
    // const id = mediaObj.Id;
    // const type = mediaObj.Type;
    // const genreId = mediaObj?.GenresNames?.[0]?.Id;
    // console.log('from swippppper', id, type, genreId);
    
    // this.btnsService.updateModalMediaInfo(id, type, genreId, true);
    // this.btnsService.isOpneModal.set(true);
  }
}