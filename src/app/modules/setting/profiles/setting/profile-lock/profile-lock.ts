import { Toaster } from './../../../../shared/toaster/toaster';
// profile-lock.component.ts
import { Component, inject, OnInit, signal } from '@angular/core';
import { Navbar } from "../../../shared/navbar/navbar";
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { StorageService } from '../../../../shared/services/storageService/storage-service';
import { AuthService } from '../../../../Auth/services/auth';
import { ProfileService } from '../../../../Auth/services/profile';

@Component({
  selector: 'app-profile-lock',
  imports: [Navbar, FormsModule, CommonModule],
  templateUrl: './profile-lock.html',
  styleUrl: './profile-lock.css',
})
export class ProfileLock implements OnInit {
  private storageService = inject(StorageService);
  private activatedRoute = inject(ActivatedRoute);
  private authService = inject(AuthService);
  private ProfileService = inject(ProfileService)
  // private toaster = inject(Toaster)
  profileName = signal<string>('')
  email = signal<string>('')
  isModalOpen: boolean = false;
  isPasswordModalOpen: boolean = false;
  selectedMethod: string | null = null;
  password: string = '';
  selectedProfileId = signal<string|null>(null);

  constructor(private router: Router) {}
  
  ngOnInit(): void {
    const email = this.storageService.getEmail
    console.log(email);
    if (email) {
      this.email.set(email)
    }
    const profileName = history.state['profileName'] || ''
    const pId = history.state['selectedProfileId']||"not found"
    this.profileName.set(profileName);
    this.selectedProfileId.set(pId)
    console.log(this.profileName());
    console.log('dsd' , this.selectedProfileId());
    
  }

  goBack() {
    this.router.navigate(['/profile-settings'],{
      state:{
        selectedProfileId:this.selectedProfileId()
      }
    });
  }

  createLock() {
    console.log('Create Profile Lock clicked');
    this.storageService.setData('selectedProfileId' , this.selectedProfileId()!)
    this.openModal()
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

    console.log('Password entered:', this.password);
    const loginData = {
      email:this.email(),
      password:this.password
    }
    this.authService.loginWithEmailAndPassword(loginData).subscribe({
      next:(res)=>{
        console.log( 'from looooooooock',res);
        this.router.navigate(['confirm-lock'])
          this.closePasswordModal();
      this.closeModal();
        
      },
      error:(err)=>{
        console.log(err);
        // this.toaster.toaster.error('Wrong Password')
      }
    })
  
  }

  ConfirmByEmail(){
    this.ProfileService.confirmLockProfileByEmail('LockProfile' , this.email()).subscribe({
      next:(res)=>{console.log(res);
      },
      error:(err)=>{console.log(err);}
      
    })
  }
}