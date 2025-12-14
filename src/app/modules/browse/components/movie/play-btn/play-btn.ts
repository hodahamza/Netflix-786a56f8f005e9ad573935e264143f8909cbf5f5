import { Component, inject, input, output } from '@angular/core';
import { IMovie } from '../interfaces/imovie-response';
import { ITvshow } from '../interfaces/itvshow-response';
import { Router } from '@angular/router';

@Component({
  selector: 'app-play-btn',
  imports: [],
  templateUrl: './play-btn.html',
  styleUrl: './play-btn.css',
})
export class PlayBtn {
  private router = inject(Router);
  btnClass = input.required<string>();
  playBtnClicked = output();
   media = input<IMovie|ITvshow|null>();
  onclick(event:Event){
    event.stopPropagation();  // ✅ مهم جداً
  event.preventDefault();
  this.playBtnClicked.emit();
  
console.log('play btn clicked');
    console.log('from play btn',this.media());
     const id = this.media()?.Id;
    const type = this.media()?.Type;
    const seasonNumber = -1
    const episodeNumber = 0
    console.log('play btn clicked', id, type);
    if (type===0) {
      this.router.navigate(['/media-play'],{
       queryParams: { id, type}
    });
    }else{

      this.router.navigate(['/media-play'],{
        queryParams: { id, type  , seasonNumber , episodeNumber}
     });
    }
    
  }
}
