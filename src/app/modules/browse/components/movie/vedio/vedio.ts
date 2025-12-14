import { Component, input, signal, OnInit, inject, ElementRef, ViewChild, effect } from '@angular/core';
import { InfoBtn } from "../info-btn/info-btn";
import { IMovie } from '../interfaces/imovie-response';
import { ITvshow } from '../interfaces/itvshow-response';
import { PlayBtn } from "../play-btn/play-btn";
import { BtnsService } from '../services/btns-service';
import { MediaService } from '../services/media-service';
import { Router } from '@angular/router';
import { VedioService } from './vedio-service';
import { TruncatePipe } from '../../../../shared/pipes/truncate-pipe';

@Component({
  selector: 'app-vedio',
  imports: [InfoBtn, PlayBtn , TruncatePipe],
  templateUrl: './vedio.html',
  styleUrl: './vedio.css',
})
export class Vedio implements OnInit {

  router = inject(Router);
  btnsService = inject(BtnsService);
  vedioService = inject(VedioService);

 

  
  showImage = signal(true);
  showDescription = signal(true);   
  fadeDesc = signal(false);         
  showMute = signal(false);

  isMuted = true;

  mediaData = this.vedioService.vedioData;

  @ViewChild('vedioPlayer') vedioPlayer!: ElementRef<HTMLVideoElement>;

 constructor() {
  effect(() => {
    console.log('from vedio media changed to', this.mediaData());

    // لو الفيديو جاهز ابدأ
    if (this.vedioPlayer) {
      this.startSequence();
    }
  });
}
  ngOnInit(): void {}

ngAfterViewInit(): void {
  this.startSequence();
}

  startSequence() {
    console.log('sequence started..........');
    
    setTimeout(() => {
      this.showImage.set(false);
      this.startVideo();
      this.showMute.set(true);
    }, 3000);

    setTimeout(() => {
      this.fadeDesc.set(true);
    }, 4000);

    setTimeout(() => {
      this.showDescription.set(false);
    }, 6000);
  }

  startVideo() {
    if (this.vedioPlayer) {
      console.log('vedio started');
      
      this.vedioPlayer.nativeElement.play().catch(err => console.log(err));
    }
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
  }



  onVedioEnded() {
    this.showImage.set(true);
    this.showDescription.set(true);
    this.fadeDesc.set(false);
    this.showMute.set(false);

    // Start again
    // this.startSequence();
  }
}
