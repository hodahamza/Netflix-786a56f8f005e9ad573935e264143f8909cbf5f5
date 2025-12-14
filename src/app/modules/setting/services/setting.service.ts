import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/enviroment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IViewActivityResponse } from '../profiles/setting/view-activity/iview-activity';

export interface updatePasswordRequest {
  OldPassword: string;
  NewPassword: string;
}

export interface updatePasswordResponse {
  Success: true;
  Message: string;
  Data: string;
  Errors: string[];
}

@Injectable({
  providedIn: 'root',
})
export class SettingService {
  private apiUrl = `${environment.apiUrl}Auth/change-password`;

  private http = inject(HttpClient);

  updatePassword(credentials: updatePasswordRequest): Observable<updatePasswordResponse> {
    return this.http.post<updatePasswordResponse>(this.apiUrl, credentials);
  }

  transferProfile(ProfileId:string , Email:string){
    return this.http.post(`${environment.apiUrl}/User/send-copy-profile-email` , {
      Email,
      ProfileId
    })
  }

  GetViewActivity(profileId:string){
   return this.http.get<IViewActivityResponse>(`${environment.apiUrl}UserHistory/me/history?profileId=${profileId}`)
  }
}
