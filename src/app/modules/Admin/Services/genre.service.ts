import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/enviroment';
import { ApiResponse, Genre, CreateGenreRequest } from '../Interfaces/admin.modal';

@Injectable({
  providedIn: 'root',
})
export class GenreService {
  private apiUrl = `${environment.apiUrl}Genre`;
  private http = inject(HttpClient);

  getAllGenres(): Observable<ApiResponse<Genre[]>> {
    return this.http.get<ApiResponse<Genre[]>>(this.apiUrl);
  }

  getGenreById(id: string): Observable<ApiResponse<Genre>> {
    return this.http.get<ApiResponse<Genre>>(`${this.apiUrl}/${id}`);
  }

  createGenre(genre: CreateGenreRequest): Observable<ApiResponse<Genre>> {
    return this.http.post<ApiResponse<Genre>>(this.apiUrl, genre);
  }

  updateGenre(id: string, genre: CreateGenreRequest): Observable<ApiResponse<Genre>> {
    return this.http.put<ApiResponse<Genre>>(`${this.apiUrl}/${id}`, genre);
  }

  deleteGenre(id: string): Observable<ApiResponse<boolean>> {
    return this.http.delete<ApiResponse<boolean>>(`${this.apiUrl}/${id}`);
  }
}
