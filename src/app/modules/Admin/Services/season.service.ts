import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/enviroment';
import { ApiResponse, Season, CreateSeasonRequest } from '../Interfaces/admin.modal';

@Injectable({
  providedIn: 'root',
})
export class SeasonService {
  private apiUrl = `${environment.apiUrl}AdminTvShow`;
  private http = inject(HttpClient);

  getSeasonsByTvShow(tvShowId: string): Observable<ApiResponse<Season[]>> {
    return this.http.get<ApiResponse<Season[]>>(`${this.apiUrl}/${tvShowId}/seasons`);
  }

  createSeason(tvShowId: string, season: CreateSeasonRequest): Observable<ApiResponse<Season>> {
    return this.http.post<ApiResponse<Season>>(`${this.apiUrl}/${tvShowId}/seasons`, season);
  }

  updateSeason(
    tvShowId: string,
    seasonId: string,
    season: CreateSeasonRequest
  ): Observable<ApiResponse<Season>> {
    return this.http.put<ApiResponse<Season>>(
      `${this.apiUrl}/${tvShowId}/seasons/${seasonId}`,
      season
    );
  }

  deleteSeason(seasonId: string): Observable<ApiResponse<boolean>> {
    return this.http.delete<ApiResponse<boolean>>(`${this.apiUrl}/Seasons/${seasonId}`);
  }
}
