import { Component, OnInit, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

import {} from '../profile.service';
import { PROFILE_KEY, StorageService } from '../../shared/services/storageService/storage-service';
import { environment } from '../../../../environments/enviroment';
import { ProfileService, ProfileResponse, ProfileCreateRequest } from '../../Auth/services/profile';
import { PreviousRouteService } from '../../shared/services/previousRoute/previous-route-service';

interface SubscriptionInfo {
  planName: string;
  maxProfiles: number;
  currentProfiles: number;
}

interface LocalProfile {
  id: string;
  name: string;
  userId: string;
}

@Component({
  selector: 'app-choose-profile',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <div class="profile-container">
      <!-- Header -->
      <div class="profile-header">
        <div class="netflix-logo" (click)="goHome()">
          <svg viewBox="0 0 111 30" class="logo-svg" aria-hidden="true" role="img">
            <g>
              <path
                d="M105.06233,14.2806261 L110.999156,30 C109.249227,29.7497422 107.500234,29.4366857 105.718437,29.1554972 L102.374168,20.4686475 L98.9371075,28.4375293 C97.2499766,28.1563408 95.5928391,28.061674 93.9057081,27.8432843 L99.9372012,14.0931671 L94.4680851,-5.68434189e-14 L99.5313525,-5.68434189e-14 L102.593495,7.87421502 L105.874965,-5.68434189e-14 L110.999156,-5.68434189e-14 L105.06233,14.2806261 Z M90.4686475,-5.68434189e-14 L85.8749649,-5.68434189e-14 L85.8749649,27.2499766 C87.3746368,27.3437061 88.9371075,27.4055675 90.4686475,27.5930265 L90.4686475,-5.68434189e-14 Z M81.9055207,26.93692 C77.7186241,26.6557316 73.5307901,26.4064111 69.250164,26.3117443 L69.250164,-5.68434189e-14 L73.9366389,-5.68434189e-14 L73.9366389,21.8745899 C76.6248008,21.9373887 79.3120255,22.1557784 81.9055207,22.2804387 L81.9055207,26.93692 Z M64.2496954,10.6561065 L64.2496954,15.3435186 L57.8442216,15.3435186 L57.8442216,25.9996251 L53.2186709,25.9996251 L53.2186709,-5.68434189e-14 L66.3436123,-5.68434189e-14 L66.3436123,4.68741213 L57.8442216,4.68741213 L57.8442216,10.6561065 L64.2496954,10.6561065 Z M45.3435186,4.68741213 L45.3435186,26.2498828 C43.7810479,26.2498828 42.1876465,26.2498828 40.6561065,26.3117443 L40.6561065,4.68741213 L35.8121661,4.68741213 L35.8121661,-5.68434189e-14 L50.2183897,-5.68434189e-14 L50.2183897,4.68741213 L45.3435186,4.68741213 Z M30.749836,15.5928391 C28.687787,15.5928391 26.2498828,15.5928391 24.4999531,15.6875059 L24.4999531,22.6562939 C27.2499766,22.4678976 30,22.2495079 32.7809542,22.1557784 L32.7809542,26.6557316 L19.812541,27.6876933 L19.812541,-5.68434189e-14 L32.7809542,-5.68434189e-14 L32.7809542,4.68741213 L24.4999531,4.68741213 L24.4999531,10.9991564 C26.3126816,10.9991564 29.0936358,10.9054269 30.749836,10.9054269 L30.749836,15.5928391 Z M4.78114163,12.9684132 L4.78114163,29.3429562 C3.09401069,29.5313525 1.59340144,29.7497422 0,30 L0,-5.68434189e-14 L4.4690224,-5.68434189e-14 L10.562377,17.0315868 L10.562377,-5.68434189e-14 L15.2497891,-5.68434189e-14 L15.2497891,28.061674 C13.5935889,28.3437998 11.906458,28.4375293 10.1246602,28.6868498 L4.78114163,12.9684132 Z"
              ></path>
            </g>
          </svg>
        </div>
        <div class="header-actions">
        </div>
      </div>

      <!-- Main Content -->
      <div class="profile-content">
        <h1 class="profile-title">Who's watching?</h1>

        <!-- Profiles Grid -->
        <div class="profiles-grid">
          <!-- Existing Profiles -->
          <div
            class="profile-item"
            *ngFor="let profile of profiles()"
            (click)="isManageMode() ? onEditProfile(profile) : selectProfile(profile.Id , profile)"
          >
            <div class="profile-avatar" [class.manage-mode]="isManageMode()">
              <img [src]="getProfileImage(profile.ProfileName)" [alt]="profile.ProfileName" />
              <!-- Edit Overlay -->
              <div class="edit-overlay" *ngIf="isManageMode()">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="white">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                </svg>
              </div>
            </div>
            <span class="profile-name d-block">{{ profile.ProfileName }}</span>
            @if(profile.IsLocked){
              <i class="fa-solid fa-lock "></i>
            }
          </div>

          <!-- Add Profile Button -->
          <div
            class="profile-item add-profile"
            *ngIf="canAddProfile() && !isManageMode()"
            (click)="showAddProfileForm()"
          >
            <div class="profile-avatar add-avatar">
              <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 5v14M5 12h14"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                />
              </svg>
            </div>
            <span class="profile-name">Add Profile</span>
          </div>
        </div>

        <!-- Manage Profiles Button -->
      </div>

      <!-- Add Profile Modal -->
      <div class="modal-overlay" *ngIf="showAddProfileModal()" (click)="closeAddProfile()">
        <div class="modal-content" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <h2>Add Profile</h2>
            <button class="close-btn" (click)="closeAddProfile()">×</button>
          </div>
          <div class="modal-body">
            <div class="profile-form">
              <div class="form-avatar">
                <img [src]="getProfileImage(newProfileName() || 'Default')" alt="Profile" />
              </div>
              <div class="form-inputs">
                <input
                  type="text"
                  [ngModel]="newProfileName()"
                  (ngModelChange)="newProfileName.set($event)"
                  placeholder="Name"
                  class="profile-input"
                  maxlength="20"
                />
                <div class="form-check w-50 ms-1  my-2">
                  <label class="form-check-label" for="kidsCheck">This profile is for kids</label>
                  <input
                    type="checkbox"
                    [(ngModel)]="isForKids"
                    class="form-check-input"
                    id="kidsCheck"
                  />
                </div>

                <div class="error-message" *ngIf="error()">{{ error() }}</div>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button class="cancel-btn" (click)="closeAddProfile()">Cancel</button>
            <button class="save-btn" (click)="createProfile()" [disabled]="isLoading()">
              <span *ngIf="!isLoading()">Save</span>
              <div *ngIf="isLoading()" class="loading-spinner"></div>
            </button>
          </div>
        </div>
      </div>

      <div class="d-flex ">
        <button id="mng" class="btn manage-btn mx-auto" (click)="toggleManageMode()">
          {{ isManageMode() ? 'Done' : 'Manage Profiles' }}
        </button>
      </div>
    </div>
  `,
  styleUrls: ['./choose-profile.css'],
})
export class ChooseProfile implements OnInit {
  // -----------------------------------------
  // Signals (Reactive State)
  // -----------------------------------------
  profiles = signal<ProfileResponse[]>([]);
  userId = signal<string>('');
  newProfileName = signal<string>('');
  isForKids = signal<boolean>(false);
  error = signal<string>('');
  showAddProfileModal = signal<boolean>(false);
  isLoading = signal<boolean>(false);
  // Manage mode toggle
  isManageMode = signal<boolean>(false);

  // -----------------------------------------
  // Inject services
  // -----------------------------------------
  private storage = inject(StorageService);
  private profileService = inject(ProfileService);
  private http = inject(HttpClient);
  private router = inject(Router);
  private prevRoute = inject(PreviousRouteService)

  // -----------------------------------------
  // Lifecycle
  // -----------------------------------------
  ngOnInit(): void {
    const accessToken = this.storage.accessToken;
    this.userId.set(String(accessToken));
    this.loadProfiles();
  }

  // -----------------------------------------
  // Load Profiles
  // -----------------------------------------
  loadProfiles(): void {
    this.profileService.getUserProfiles().subscribe({
      next: (res: ProfileResponse[]) => {
        console.log('reeeeesposnse',res);
        const mapped = res.map((p) => ({
          id: p.Id,
          name: p.ProfileName,
          userId: p.UserId,
        }));
        this.profiles.set(res);
      },
      error: (err) => {
        console.error('Error loading profiles:', err);
        this.error.set('Failed to load profiles.');
        this.profiles.set([]);
      },
    });
  }

  // -----------------------------------------
  // Select Profile
  // -----------------------------------------
  selectProfile(profileId: string , profile:ProfileResponse): void {
    const selected = this.profiles().find((p) => p.Id === profileId);
    if (!selected) return;
    if (profile.IsLocked) {
      this.router.navigate(['/verifyLockedProfile'],{
        state:{
          profileName:profile.ProfileName,
          profileId:profileId
        }
      })
    }
    else{

      const profileObj: ProfileResponse = {
        Id: selected.Id,
        ProfileName: selected.ProfileName,
        UserId: selected.UserId,
        CurrentState: 0,
        WatchListItems: [],
        IsLocked: false,
        CreatedDate: ''
      };
  
      this.profileService.setCurrentProfile(profileObj);
      this.router.navigate(['/layout']);
    }
  }

  // -----------------------------------------
  // Manage Mode
  // -----------------------------------------
  toggleManageMode(): void {
    this.isManageMode.update(mode => !mode);
  }

  onEditProfile(profile:ProfileResponse): void {
    console.log('Edit profile clicked:', profile);
    // Add your edit logic here
    this.router.navigate(['/editProfile-lock'],{
      state:{
        selectedProfileId:profile.Id,
        profileName:profile.ProfileName
      }
    })
  }

  // -----------------------------------------
  // Add Profile Modal
  // -----------------------------------------
  showAddProfileForm(): void {
    this.showAddProfileModal.set(true);
  }

  closeAddProfile(): void {
    this.showAddProfileModal.set(false);
    this.newProfileName.set('');
    this.error.set('');
  }

  canAddProfile(): boolean {
    const MAX_PROFILES = 5;
    return this.profiles().length < MAX_PROFILES;
  }

  // -----------------------------------------
  // Create Profile
  // -----------------------------------------
  createProfile(): void {
    const name = this.newProfileName().trim();

    if (!name) {
      this.error.set('Profile name cannot be empty.');
      return;
    }

    this.isLoading.set(true);
    const createRequest: ProfileCreateRequest = {
      ProfileName: name,
      IsKidProfile: this.isForKids(),
    };
    this.profileService.createProfile(createRequest).subscribe({
      next: (res) => {
        let created: any = null;

        if (res?.Data?.length > 0) created = res.Data[0];
        else if (res?.Id) created = res;

        if (!created) {
          this.error.set('Could not create profile.');
          this.isLoading.set(false);
          return;
        }

        this.profiles.update((arr) => [
          ...arr,
          {
            Id: created.Id,
            ProfileName: created.ProfileName,
            UserId: created.UserId,
            CurrentState: 0,
            WatchListItems: [],
            IsLocked: false,
            CreatedDate: ''
          },
        ]);

        this.closeAddProfile();
        this.isLoading.set(false);
      },
      error: () => {
        this.error.set('Failed to create profile.');
        this.isLoading.set(false);
      },
    });
  }

  // -----------------------------------------
  // Profile Avatar Generator
  // -----------------------------------------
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

  // -----------------------------------------
  // Navigation
  // -----------------------------------------
  goHome() {
    this.router.navigate(['/Home']);
  }

  goToAccount() {
    this.router.navigate(['/account']);
  }

  logout() {
    this.storage.clearStorage();
    this.router.navigate(['/login']);
  }
}