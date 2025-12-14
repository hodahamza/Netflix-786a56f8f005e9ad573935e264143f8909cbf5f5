import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';
import { signal } from '@angular/core';
import { environment } from '../../../../environments/enviroment';
import { PROFILE_KEY, StorageService } from '../../shared/services/storageService/storage-service';
import { Observable } from 'rxjs';

export interface ProfileResponse {
  Id: string;
  CurrentState: number;
  UserId: string;
  ProfileName: string;
  WatchListItems: WatchListItem[];
   IsLocked: boolean;
   CreatedDate: string;
   
}

export interface ProfileCreateRequest {
  ProfileName: string;
  IsKidProfile: boolean;
}

export interface WatchListItem {
  Id: string;
  CurrentState: number;
  ProfileId: string;
  ContentType: number;
  ContentId: string;
  AddedAt: string;
} 

export interface NewProfileResponse {
  RequiresPin: boolean;
  Profile: Profile;
}

export interface Profile {
  UserId: string;
  ProfileName: string;
  IsLocked: boolean;
  WatchListItems: WatchListItem[]; // If you know the structure, replace `any` with a proper type
  Id: string;
  CurrentState: number;
  CreatedDate: string; // or Date if you plan to parse it
}

export interface checkLockedProfileRes{
   Success: boolean,
  Message: string,
  Data: null,
  Errors: null
}
export enum Type {
  edit = 'EditLockProfile',
  LockProfile = 'LockProfile',
  UnLock = 'UnLockProfile'
}
 @Injectable({
  providedIn: 'root',
})
export class ProfileService {
  private http = inject(HttpClient);
  private storage = inject(StorageService);
  private platformId = inject(PLATFORM_ID);

  private BASE_URL = `${environment.apiUrl}Profiles`;

  // -----------------------------
  // Signals (modern replacement for BehaviorSubject)
  // -----------------------------
  currentProfile = signal<NewProfileResponse | null>(null);
  profiles = signal<ProfileResponse[]>([]);

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      this.loadCurrentProfile();
    }
  }

  // --------------------------------------------------
  // LOAD CURRENT PROFILE FROM STORAGE (NO HASHING)
  // --------------------------------------------------
  private loadCurrentProfile() {
    if (!isPlatformBrowser(this.platformId)) return;

    const profileId = this.storage.getData(PROFILE_KEY);
    if (!profileId) return;

    this.getProfileById(profileId).subscribe({
      next: (res) => this.currentProfile.set(res),
    });
  }

  // --------------------------------------------------
  // LOAD ALL PROFILES FOR USER
  // --------------------------------------------------
  loadUserProfiles() {
    this.getUserProfiles().subscribe({
      next: (res) => {
        this.profiles.set(res);
      },
      error: () => this.profiles.set([]),
    });
  }

  // API call
  getUserProfiles(): Observable<ProfileResponse[]> {
    return this.http.get<Profile[]>(`${this.BASE_URL}`);
  }

  // --------------------------------------------------
  // GET PROFILE BY ID
  // --------------------------------------------------
  getProfileById(id: string) {
    return this.http.get<NewProfileResponse>(`${this.BASE_URL}/${id}`);
  }

  // --------------------------------------------------
  // CREATE PROFILE
  // --------------------------------------------------
  createProfile(request: ProfileCreateRequest): Observable<any> {
    return this.http.post<any>(`${this.BASE_URL}`, request);
  }

  // --------------------------------------------------
  // DELETE PROFILE
  // --------------------------------------------------
  deleteProfile(id: string) {
    return this.http.delete<void>(`${this.BASE_URL}/${id}`);
  }

  // --------------------------------------------------
  // SET ACTIVE PROFILE (saved to storage)
  // --------------------------------------------------
  setCurrentProfile(profile: ProfileResponse) {
    if (!isPlatformBrowser(this.platformId)) return;

    this.storage.setData(PROFILE_KEY, profile.Id);
  }

  // --------------------------------------------------
  // CLEAR ACTIVE PROFILE
  // --------------------------------------------------
  clearCurrentProfile() {
    this.storage.deleteData(PROFILE_KEY);
    this.currentProfile.set(null);
  }

  // --------------------------------------------------
  // SIMPLE GETTERS
  // --------------------------------------------------
  getCurrentProfileValue() {
    return this.currentProfile();
  }

  confirmLockProfileByEmail(type:string , Email:string){
    return this.http.post(`${this.BASE_URL}/send-magic-link?type=${type}` , {Email})
  }

  lockProfile(profileId:string , pinCode:string ){
    return this.http.post(`${this.BASE_URL}/${profileId}/lock` , {
      PinCode:pinCode
    })
  }

 confirmUnLockProfileByPass(Email:string, Password:string , profileId:string){
  console.log(Email , Password , profileId);
  
  return this.http.post(`${this.BASE_URL}/unlock-by-password` ,
    {
      Email,
      Password
    },
    {
       headers:{
        profileId
    }
    }
  )
 }


checkLockedProfileCredintals(profileId:string , PinCode:string){
  return this.http.post<checkLockedProfileRes>(`${this.BASE_URL}/${profileId}/profile/login`,{
    PinCode
  })
}


  getProfileImage(name: string): string {
    const avatars = [
      './assets/profileImages/Netflix-avatar.png',
      './assets/profileImages/netflix3.jpg',
      './assets/profileImages/netflix4.jpg',
      './assets/profileImages/netflix2.jpg',
    ];

    const hash = name.split('').reduce((a, b) => {
      a = (a << 5) - a + b.charCodeAt(0);
      return a & a;
    }, 0);

    return avatars[Math.abs(hash) % avatars.length];
  }
}
