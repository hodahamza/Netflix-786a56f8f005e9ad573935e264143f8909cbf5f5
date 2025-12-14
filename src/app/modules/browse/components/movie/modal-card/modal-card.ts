import { Component, inject, input, OnInit, signal, ViewEncapsulation } from '@angular/core';
import {  IMovie } from '../interfaces/imovie-response';
import { ITvshow } from '../interfaces/itvshow-response';
import { PlayBtn } from '../play-btn/play-btn';
import { Router } from '@angular/router';
import { AddToListBtn } from "../add-to-list-btn/add-to-list-btn";
import { TruncatePipe } from '../../../../shared/pipes/truncate-pipe';

@Component({
  selector: 'app-modal-card',
  imports: [PlayBtn, AddToListBtn , TruncatePipe],
  templateUrl: './modal-card.html',
  styleUrl: './modal-card.css',
  encapsulation: ViewEncapsulation.None,
})
export class ModalCard implements OnInit {
  router = inject(Router);
  movie = input<IMovie | ITvshow |null>(null);
  ngOnInit(): void {
    // console.log("form modal card" ,this.movie);
    // console.log("ssssss");
  }

  onPlayBtnClicked(media: IMovie | ITvshow ) {
    console.log('from modal-card play btn clicked');
    const id = media?.Id;
    const type = media?.Type;
    console.log('play btn clicked', id, type);
    this.router.navigate(['/media-play', media?.Id, media?.Type], {
      state: { id, type },
    });
  }
}
