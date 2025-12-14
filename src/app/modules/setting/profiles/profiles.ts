import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ProfileResponse, ProfileService, ProfileCreateRequest } from '../../Auth/services/profile';
import { PROFILE_KEY, StorageService } from '../../shared/services/storageService/storage-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-profiles',
  imports: [FormsModule],
  templateUrl: './profiles.html',
  styleUrl: './profiles.css',
})
export class Profiles implements OnInit, OnDestroy {
  private ProfilesService = inject(ProfileService);
  private storageService = inject(StorageService);
  private router = inject(Router);
  
  // Modal state
  isOpen = signal(false);
  
  // Profile creation state (using signals)
  newProfileName = signal<string>('');
  isKidsProfile = signal<boolean>(false);
  error = signal<string>('');
  isLoading = signal<boolean>(false);
  
  // Profiles list
  allPorfiles = signal<ProfileResponse[] | null>(null);
  
  userProfileId: string | null = '';

  ngOnInit(): void {
    this.getAllProfiles();
    this.userProfileId = this.storageService.getProfileId();
    console.log(this.userProfileId);
  }

  ngOnDestroy(): void {}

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

  private getAllProfiles() {
    this.ProfilesService.getUserProfiles().subscribe({
      next: (res) => {
        this.allPorfiles.set(res);
        console.log(res);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  OnTransferProfile() {
    const userprofile = this.allPorfiles()?.find((p) => p.Id == this.userProfileId);
    const profile = {
      img: this.getProfileImage(userprofile?.ProfileName as string),
      name: userprofile?.ProfileName,
      id: userprofile?.Id,
    };
    console.log(profile);

    this.router.navigate(['/transferProfile'], {
      state: profile,
    });
  }

  openSetting(profileId: any, i: any) {
    console.log(profileId, i);
    
    this.storageService.setData('selectedProfile', profileId);
    this.router.navigate(['/profile-settings'], {
      state: {
        selectedProfileId: profileId,
        isPremium: i
      }
    });
  }

  onAddProfileClicked() {
    console.log('clicked');
    this.openModal();
  }

  openModal() {
    this.isOpen.set(true);
  }

  closeModal() {
    this.isOpen.set(false);
    // Reset form
    this.newProfileName.set('');
    this.isKidsProfile.set(false);
    this.error.set('');
  }

  toggleKidsProfile() {
    this.isKidsProfile.set(!this.isKidsProfile())
  }

  // Create Profile - using the logic from ChooseProfile component
  createProfile(): void {
    const name = this.newProfileName().trim();

    if (!name) {
      this.error.set('Profile name cannot be empty.');
      return;
    }

    this.isLoading.set(true);
    this.error.set(''); // Clear any previous errors

    const createRequest: ProfileCreateRequest = {
      ProfileName: name,
      IsKidProfile: this.isKidsProfile(),
    };

    this.ProfilesService.createProfile(createRequest).subscribe({
      next: (res) => {
        let created: any = null;

        // Handle different response structures
        if (res?.Data?.length > 0) {
          created = res.Data[0];
        } else if (res?.Id) {
          created = res;
        }

        if (!created) {
          this.error.set('Could not create profile.');
          this.isLoading.set(false);
          return;
        }

        // Add the new profile to the list
        const newProfile: ProfileResponse = {
          Id: created.Id,
          ProfileName: created.ProfileName,
          UserId: created.UserId,
          CurrentState: 0,
          WatchListItems: [],
          IsLocked: false,
          CreatedDate: created.CreatedDate || ''
        };

        // Update the profiles list
        this.allPorfiles.update((profiles) => {
          return profiles ? [...profiles, newProfile] : [newProfile];
        });

        // Close modal and reset state
        this.closeModal();
        this.isLoading.set(false);

        console.log('Profile created successfully:', newProfile);
      },
      error: (err) => {
        console.error('Error creating profile:', err);
        this.error.set('Failed to create profile. Please try again.');
        this.isLoading.set(false);
      },
    });
  }

  onCancel() {
    this.closeModal();
  }
}