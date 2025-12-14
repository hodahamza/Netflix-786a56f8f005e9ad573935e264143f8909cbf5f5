import { Component, inject, OnInit, signal } from '@angular/core';
import { Navbar } from '../../../shared/navbar/navbar';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../../../Auth/services/auth';
import { StorageService } from '../../../../shared/services/storageService/storage-service';
import { ProfileService } from '../../../../Auth/services/profile';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ToasterService } from '../../../../shared/services/toaster/toaster.service';
import { PreviousRouteService } from '../../../../shared/services/previousRoute/previous-route-service';

@Component({
  selector: 'app-edit-profile-lock',
  imports: [Navbar, FormsModule, CommonModule],
  templateUrl: './edit-profile-lock.html',
  styleUrl: './edit-profile-lock.css',
})
export class EditProfileLock implements OnInit {
  private storageService = inject(StorageService);
  private activatedRoute = inject(ActivatedRoute);
  private authService = inject(AuthService);
  private ProfileService = inject(ProfileService);
  private toaster = inject(ToasterService);
  private prevRoute = inject(PreviousRouteService)
  
  private router = inject(Router);
  isEditing = signal<boolean>(true);
  // private toaster = inject(Toaster)
  profileName = signal<string>('');
  email = signal<string>('');
  isModalOpen: boolean = false;
  isPasswordModalOpen: boolean = false;
  selectedMethod: string | null = null;
  password: string = '';
  selectedProfileId = signal<string | null>(null);
  profileImg = signal<string | null>(null);

  ngOnInit(): void {
    const email = this.storageService.getEmail;
    console.log(email);
   console.log("klklk" , this.prevRoute.getPreviousUrl());
   
    if (email) {
      this.email.set(email);
    }
    const profileName = history.state['profileName'] || '';
    const s_PID = history.state['selectedProfileId'] || 'nooooooooo id y man';
    this.profileName.set(profileName);
    this.selectedProfileId.set(s_PID);
    console.log('selectedProfileId', this.selectedProfileId());
    console.log('profileName', this.profileName());
    const img = this.ProfileService.getProfileImage(this.profileName());
    this.profileImg.set(img);
    console.log('profileImg', this.profileImg());
  }
  goBack(): void {
    console.log('Going back...');
    // هنا يمكنك إضافة كود الرجوع للصفحة السابقة
     this.router.navigate([`${this.prevRoute.getPreviousUrl()}`],{
      state:{
        selectedProfileId:this.selectedProfileId()
      }
     });
  }

  onclick() {
    console.log('Create Profile Lock clicked');
    this.openModal();
  }
  onDeleteClicked(){
    this.isEditing.set(false);
    console.log('from click delete',this.isEditing());
    
  }

  openModal(): void {
    this.isModalOpen = true;
    document.body.classList.add('modal-open');
  }

  closeModal(): void {
    this.isModalOpen = false;
    this.selectedMethod = null;
    document.body.classList.remove('modal-open');
  }

  selectMethod(method: string): void {
    this.selectedMethod = method;
    console.log('Selected method:', method);

    if (method === 'password') {
      this.openPasswordModal();
    }
  }

  openPasswordModal(): void {
    this.isPasswordModalOpen = true;
  }

  closePasswordModal(): void {
    this.isPasswordModalOpen = false;
    this.password = '';
  }

  confirmPassword(): void {
    if (this.isEditing() === true) {
      console.log('Password entered:', this.password);
      const loginData = {
        email: this.email(),
        password: this.password,
      };
      this.authService.loginWithEmailAndPassword(loginData).subscribe({
        next: (res) => {
                console.log('is editing form delete',this.isEditing());

          console.log('from looooooooock', res);
          this.router.navigate(['/confirm-lock']);
          this.closePasswordModal();
          this.closeModal();
        },
        error: (err) => {
          console.log(err);
          // this.toaster.toaster.error('Wrong Password')
        },
      });
    }
    else{
      console.log('is editing form delete',this.isEditing());
      
      this.ProfileService.confirmUnLockProfileByPass(this.email() , this.password , this.selectedProfileId()!)
      .subscribe({
        next:(res)=>{
          console.log('form delete',res);
          this.toaster.success("profile Unlocked successfuly")
          this.router.navigate(['profile-settings'],{
            state:{
               selectedProfileId: this.selectedProfileId()
            }
          })
        },
        error:(err)=>{
          console.log(err);
          
        }
      })
    }
  }

  ConfirmByEmail() {
    this.ProfileService.confirmLockProfileByEmail('LockProfile', this.email()).subscribe({
      next: (res) => {
        console.log(res);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
