import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/enviroment';
import { ApiResponse, Episode, CreateEpisodeRequest } from '../Interfaces/admin.modal';

@Injectable({
  providedIn: 'root',
})
export class EpisodeService {
  private apiUrl = `${environment.apiUrl}AdminTvShow`;
  private http = inject(HttpClient);

  getEpisodesBySeason(seasonId: string): Observable<ApiResponse<Episode[]>> {
    return this.http.get<ApiResponse<Episode[]>>(`${this.apiUrl}/${seasonId}/episodes`);
  }

  createEpisode(seasonId: string, episode: CreateEpisodeRequest): Observable<ApiResponse<Episode>> {
    return this.http.post<ApiResponse<Episode>>(`${this.apiUrl}/${seasonId}/episodes`, episode);
  }

  updateEpisode(
    tvShowId: string,
    seasonId: string,
    episodeId: string,
    episode: CreateEpisodeRequest
  ): Observable<ApiResponse<Episode>> {
    return this.http.put<ApiResponse<Episode>>(
      `${this.apiUrl}/${tvShowId}/seasons/${seasonId}/episodes/${episodeId}`,
      episode
    );
  }

  deleteEpisode(
    tvShowId: string,
    seasonId: string,
    episodeId: string
  ): Observable<ApiResponse<boolean>> {
    return this.http.delete<ApiResponse<boolean>>(
      `${this.apiUrl}/${tvShowId}/seasons/${seasonId}/episodes/${episodeId}`
    );
  }
}
