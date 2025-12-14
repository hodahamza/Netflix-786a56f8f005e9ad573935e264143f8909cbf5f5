// ============================================
// setting.component.ts
// ============================================
import { Component, inject, signal } from '@angular/core';
import { Navbar } from '../../shared/navbar/navbar';
import { CommonModule } from '@angular/common';
import {
  NewProfileResponse,
  ProfileResponse,
  ProfileService,
} from '../../../Auth/services/profile';
import { StorageService } from '../../../shared/services/storageService/storage-service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-profile-setting',
  imports: [Navbar, RouterLink, CommonModule],
  templateUrl: './setting.html',
  styleUrl: './setting.css',
})
export class profileSetting {
  profileService = inject(ProfileService);
  strorageService = inject(StorageService);
  private activatedRoute = inject(ActivatedRoute);
  private router = inject(Router);
  
  profileId = signal<string>('');
  selectedProfile = signal<ProfileResponse | null>(null);
  profileImage = signal<string>('');
  isPremium = signal<boolean>(false);
  showDeleteModal = signal<boolean>(false); // إضافة signal للمودال

  ngOnInit(): void {
    const profileId = history.state['selectedProfileId'] || 'not found y zemely';
    const isPrem = history.state['isPremium'];
    
    if (profileId) {
      this.profileId.set(profileId);
    }
    if (isPrem) {
      this.isPremium.set(isPrem);
    }

    console.log('prrrrrrrrrof', profileId);
    console.log(this.isPremium());
    
    this.getAllOrofiles();
  }

  getProfileImage(name: string): string {
    console.log(name);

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

  getAllOrofiles() {
    this.profileService.getUserProfiles().subscribe({
      next: (res) => {
        console.log('reeeeeees', res);
        this.getSelectedProfile(res);
      },
    });
  }

  getSelectedProfile(arr: ProfileResponse[]) {
    const s_p = arr.filter((p) => p.Id === this.profileId());
    this.selectedProfile.set(s_p[0]);
    console.log('selected', this.selectedProfile());
    const img = this.getProfileImage(s_p[0].ProfileName);
    console.log(img);
    this.profileImage.set(img);
  }

  onProfileClick() {
    if (this.selectedProfile()?.IsLocked) {
      this.router.navigate(['/editProfile-lock'], {
        state: {
          profileName: this.selectedProfile()?.ProfileName,
          selectedProfileId: this.selectedProfile()?.Id,
        },
      });
    } else {
      this.router.navigate(['/profile-lock'], {
        state: {
          profileName: this.selectedProfile()?.ProfileName,
          selectedProfileId: this.selectedProfile()?.Id,
        },
      });
    }
  }

  // فتح المودال بس لو مش disabled
  onDeleteBtnClicked() {
    if (!this.isPremium()) {
      console.log('Opening delete modal');
      this.showDeleteModal.set(true);
    }
  }

  // إغلاق المودال
  closeDeleteModal() {
    this.showDeleteModal.set(false);
  }

  // تأكيد الحذف
  confirmDelete() {
    console.log('Deleting profile:', this.selectedProfile()?.ProfileName);
    // هنا تحط الـ logic بتاع الحذف
    this.profileService.deleteProfile(this.selectedProfile()?.Id!).subscribe({
      next:(res)=>{
        console.log(res);
        this.router.navigate(['/settings/profiles'])
        
      },
      error:(err)=>{
        console.log('errr',err);
        
      }
    });
    
    this.showDeleteModal.set(false);
    // بعد الحذف ممكن ترجع للصفحة الرئيسية
    // this.router.navigate(['/profiles']);
  }
}