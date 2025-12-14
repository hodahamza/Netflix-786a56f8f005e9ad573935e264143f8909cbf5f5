import { Component, inject, input } from '@angular/core';
import { IEpisode } from '../interfaces/itvshow-response';
import { PlayBtn } from "../play-btn/play-btn";
import { Router } from '@angular/router';

@Component({
  selector: 'app-episodes-card',
  imports: [PlayBtn],
  templateUrl: './episodes-card.html',
  styleUrl: './episodes-card.css',
})
export class EpisodesCard {
  private router = inject(Router)
  episode= input.required<IEpisode| null>();
  tvShowId = input.required<string|undefined>()

  onPlayBtnClicked(episode:IEpisode | null| undefined){
    console.log('from episode',episode);
    console.log('from episode',this.tvShowId());
    const id = this.tvShowId();
    const type = 1;
    const episodeNumber = this.episode()?.EpisodeNumber;
    const seasonNumber = this.episode()?.SeasonNumber
   this.router.navigate(['/media-play' ], {
      queryParams: { id, type , episodeNumber , seasonNumber },
    });
    
  }
}
