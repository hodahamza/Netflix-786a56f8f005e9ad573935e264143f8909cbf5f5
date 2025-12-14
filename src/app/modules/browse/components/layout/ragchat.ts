import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { StorageService } from '../../../shared/services/storageService/storage-service';
import { environment } from '../../../../../environments/enviroment';
import { Observable } from 'rxjs';

export interface RagMessageResponse {
  success: boolean,
  answer: string
}

@Injectable({
  providedIn: 'root',
})
export class Ragchat {
  private http = inject(HttpClient);
  private storage = inject(StorageService);

  private BASE_URL = `${environment.apiUrl}RagChat`;


  //send message to ragchat api
   sendMessage(payload: any): Observable<RagMessageResponse> {
    return this.http.post<RagMessageResponse>(`${this.BASE_URL}`, payload);
  }
}
