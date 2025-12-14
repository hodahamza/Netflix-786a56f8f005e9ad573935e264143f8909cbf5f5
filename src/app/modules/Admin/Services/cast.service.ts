import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/enviroment';
import { ApiResponse, Cast, CreateCastRequest } from '../Interfaces/admin.modal';

@Injectable({
  providedIn: 'root',
})
export class CastService {
  private apiUrl = `${environment.apiUrl}CastMember`;
  private http = inject(HttpClient);

  getAllCast(): Observable<ApiResponse<Cast[]>> {
    return this.http.get<ApiResponse<Cast[]>>(this.apiUrl);
  }

  createCast(cast: CreateCastRequest): Observable<ApiResponse<Cast>> {
    return this.http.post<ApiResponse<Cast>>(this.apiUrl, cast);
  }

  updateCast(id: string, cast: CreateCastRequest): Observable<ApiResponse<Cast>> {
    return this.http.put<ApiResponse<Cast>>(`${this.apiUrl}/${id}`, cast);
  }

  deleteCast(id: string): Observable<ApiResponse<boolean>> {
    return this.http.delete<ApiResponse<boolean>>(`${this.apiUrl}/${id}`);
  }
}
