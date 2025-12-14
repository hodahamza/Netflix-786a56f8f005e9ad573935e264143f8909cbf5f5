import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs';
import { environment } from '../../../environments/enviroment';
import { isPlatformBrowser } from '@angular/common';

export interface Profile {
  id: number;
  name: string;
  userId: string;
}

@Injectable({
  providedIn: 'root',
})
export class ProfileService {
  private currentProfileSubject = new BehaviorSubject<Profile | null>(null);
  private profilesSubject = new BehaviorSubject<Profile[]>([]);

  currentProfile$ = this.currentProfileSubject.asObservable();
  profiles$ = this.profilesSubject.asObservable();

  private apiUrl = `${environment.apiUrl}Profile`;

  constructor(private http: HttpClient, @Inject(PLATFORM_ID) private platformId: object) {
    // safe load - only in browser
    if (isPlatformBrowser(this.platformId)) {
      this.loadCurrentProfile();
    }
  }

  private loadCurrentProfile(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const profileId = localStorage.getItem('profileId');
    if (profileId) {
      this.getProfileById(parseInt(profileId)).subscribe({
        next: (profile) => {
          this.currentProfileSubject.next(profile);
        },
      });
    }
  }

  getHashedProfileId(profileId: number): Observable<string> {
    return this.http
      .get<{ hashedId: string }>(`${this.apiUrl}/hash/${profileId}`)
      .pipe(map((res) => res.hashedId));
  }

  getProfileIdFromHash(hashId: string): Observable<number> {
    const encodedHash = encodeURIComponent(hashId);
    return this.http.get<number>(`${this.apiUrl}/resolve/${encodedHash}`);
  }

  getProfilesByUserId(userId: string): Observable<Profile[]> {
    return this.http.get<Profile[]>(`${this.apiUrl}/profile/${userId}`);
  }

  getProfileById(id: number): Observable<Profile> {
    return this.http.get<Profile>(`${this.apiUrl}/id?id=${id}`);
  }

  setCurrentProfile(profile: Profile): void {
    if (!isPlatformBrowser(this.platformId)) return;

    this.getHashedProfileId(profile.id).subscribe((hashedId) => {
      localStorage.setItem('activeProfile', hashedId);
      this.currentProfileSubject.next(profile);
    });
  }

  getCurrentProfile(): Profile | null {
    return this.currentProfileSubject.value;
  }

  clearCurrentProfile(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    localStorage.removeItem('profileId');
    this.currentProfileSubject.next(null);
  }

  loadUserProfiles(userId: string): void {
    this.getProfilesByUserId(userId).subscribe({
      next: (profiles) => {
        this.profilesSubject.next(profiles);
      },
      error: (error) => {
        console.error('Error loading profiles:', error);
        this.profilesSubject.next([]);
      },
    });
  }

  getUserProfiles(): Profile[] {
    return this.profilesSubject.value;
  }
}
