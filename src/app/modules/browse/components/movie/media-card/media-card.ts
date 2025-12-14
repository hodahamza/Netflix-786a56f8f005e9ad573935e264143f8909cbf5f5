import { Component, Input, Output, EventEmitter, ViewEncapsulation, ViewChild, ElementRef, signal, output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IMovie } from '../interfaces/imovie-response';
import { ITvshow } from '../interfaces/itvshow-response';
import { InfoBtn } from "../info-btn/info-btn";
import { PlayBtn } from "../play-btn/play-btn";
import { AddToListBtn } from "../add-to-list-btn/add-to-list-btn";
import { Router } from '@angular/router';
import { BtnsService } from '../services/btns-service';

@Component({
  selector: 'app-media-card',
  standalone: true,
  imports: [CommonModule, InfoBtn, PlayBtn, AddToListBtn],
  templateUrl: './media-card.html',
  styleUrl: './media-card.css',
  encapsulation: ViewEncapsulation.None
})
export class MediaCard {
  private router = inject(Router);
  private btnsService = inject(BtnsService);
  // private showModal = this.btnsService.isOpneModal;
  @Input() media!: IMovie | ITvshow;
  @Output() addToListClicked = new EventEmitter<string>();

  // playBtnClicked = output();
  infoButtonClick = output();
  
  @ViewChild('videoPlayer') videoPlayer!: ElementRef<HTMLVideoElement>;
  
  isHovering = false;
  isMuted = true;
  private hoverTimeout: any;




  onAddToListClicked(){
    
  }
  onCardHover(hovering: boolean): void {
    if (hovering) {
      // عند الـ hover، استنى ثانيتين قبل تشغيل الفيديو
      this.hoverTimeout = setTimeout(() => {
        this.isHovering = true;
        // تأكد إن الفيديو يبدأ من الأول
        setTimeout(() => {
          if (this.videoPlayer?.nativeElement) {
            this.videoPlayer.nativeElement.currentTime = 0;
            this.videoPlayer.nativeElement.play();
          }
        }, 100);
      }, 2000); // ثانيتين = 2000 milliseconds
    } else {
      // لو سبت الـ hover قبل الثانيتين، امسح الـ timeout
      if (this.hoverTimeout) {
        clearTimeout(this.hoverTimeout);
      }
      this.isHovering = false;
    }
  }

  onVideoEnded(): void {
    this.isHovering = false;
  }

  ngOnDestroy(): void {
    // تنضيف الـ timeout لو الـ component اتمسح
    if (this.hoverTimeout) {
      clearTimeout(this.hoverTimeout);
    }
  }
}