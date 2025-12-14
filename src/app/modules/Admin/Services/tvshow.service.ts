import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/enviroment';
import {
  ApiResponse,
  CreateTvShowRequest,
  TvShow,
  UpdateTvShowRequest,
} from '../Interfaces/admin.modal';
@Injectable({
  providedIn: 'root',
})
export class TVShowService {
  private apiUrl = `${environment.apiUrl}AdminTvShow`;
  private http = inject(HttpClient);
  getAllTvShows(): Observable<ApiResponse<TvShow[]>> {
    return this.http.get<ApiResponse<TvShow[]>>(this.apiUrl);
  }

  getTvShowById(id: string): Observable<ApiResponse<TvShow>> {
    return this.http.get<ApiResponse<TvShow>>(`${this.apiUrl}/${id}`);
  }

  createTvShow(tvShow: CreateTvShowRequest): Observable<ApiResponse<TvShow>> {
    return this.http.post<ApiResponse<TvShow>>(this.apiUrl, tvShow);
  }

  updateTvShow(id: string, tvShow: UpdateTvShowRequest): Observable<ApiResponse<TvShow>> {
    return this.http.put<ApiResponse<TvShow>>(`${this.apiUrl}/${id}`, tvShow);
  }

  deleteTvShow(id: string): Observable<ApiResponse<boolean>> {
    return this.http.delete<ApiResponse<boolean>>(`${this.apiUrl}/${id}`);
  }
}
