// verify-locked-profile.component.ts
import { Component, ViewChildren, QueryList, ElementRef, AfterViewInit, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from "@angular/router";
import { PROFILE_KEY, StorageService } from '../services/storageService/storage-service';
import { PreviousRouteService } from '../services/previousRoute/previous-route-service';
import { AuthService } from '../../Auth/services/auth';
import { ProfileService } from '../../Auth/services/profile';

@Component({
  selector: 'app-verify-locked-profile',
  imports: [CommonModule],
  templateUrl: './verify-locked-profile.html',
  styleUrl: './verify-locked-profile.css',
})
export class VerifyLockedProfile implements AfterViewInit , OnInit {
 selectedProfileId = signal<string>('');
 selectedProfileName = signal<string>('');
 storageService = inject(StorageService);
 prevRoute = inject(PreviousRouteService)
 profileService = inject(ProfileService)
  router = inject(Router);
errorMsg = signal<string>('')
  @ViewChildren('pinInput') pinInputs!: QueryList<ElementRef<HTMLInputElement>>;
  
  pin: string[] = ['', '', '', ''];
  showError: boolean = false;

   ngOnInit(): void {
    const pId = history.state['profileId']
    const profileName = history.state['profileName']

    this.selectedProfileId.set(pId);
    this.selectedProfileName.set(profileName)
    console.log(this.selectedProfileId());
    
  }
  ngAfterViewInit(): void {
    setTimeout(() => {
      const firstInput = this.pinInputs.first?.nativeElement;
      if (firstInput) {
        firstInput.focus();
      }
    });
  }

  onInput(index: number, event: Event): void {
    const input = event.target as HTMLInputElement;
    const value = input.value;

    if (!/^\d$/.test(value)) {
      // إظهار رسالة الخطأ إذا حاول كتابة شيء غير رقم
      this.showError = true;
      this.pin[index] = '';
      input.value = '';
      return;
    }

    this.showError = false;
    
    this.pin[index] = value;

    if (value.length === 1 && index < 3) {
      const inputs = this.pinInputs.toArray();
      const nextInput = inputs[index + 1]?.nativeElement;
      if (nextInput) {
        nextInput.focus();
      }
    }

    // التحقق من اكتمال الـ PIN
    if (this.pin.every(digit => digit !== '') && index === 3) {
      this.verifyPin();
    }
  }

  onKeyDown(index: number, event: KeyboardEvent): void {
    const input = event.target as HTMLInputElement;
    
    if (event.key === 'Backspace') {
      // مسح القيمة الحالية
      this.pin[index] = '';
      input.value = '';
      
      // الرجوع للخانة السابقة
      if (index > 0) {
        const inputs = this.pinInputs.toArray();
        const prevInput = inputs[index - 1]?.nativeElement;
        if (prevInput) {
          prevInput.focus();
        }
      }
    }
  }

  onClose(event: Event): void {
    event.preventDefault();
    console.log('Close button clicked');
    this.router.navigate([`${this.prevRoute.getPreviousUrl()}`])
  }

  onForgotPin(event: Event): void {
    event.preventDefault();
    console.log('Forgot PIN clicked');
    this.router.navigate(['/editProfile-lock'],{
      state:{
        profileName:this.selectedProfileName(),
        selectedProfileId:this.selectedProfileId()
      }
    })
  }

 verifyPin(): void {
  const enteredPin = this.pin.join('');
  console.log('PIN entered:', enteredPin);
  console.log('slected id' , this.selectedProfileId());
  
  //? call end point
  this.profileService.checkLockedProfileCredintals(this.selectedProfileId() , enteredPin).subscribe({
    next:(res)=>{
      console.log(res);
      if (res.Message==='Profile logged in successfully') {
        console.log("true");
           this.router.navigateByUrl('/layout');
           this.storageService.setData(PROFILE_KEY , this.selectedProfileId())
      }
      else if(res.Message==='Invalid PIN'){
        console.log('Invalid PIN');
        this.errorMsg.set("Whoops, wrong PIN. Please try again.")
        console.log(this.errorMsg());
        
        // تفضية الـ inputs
        this.clearPinInputs();
      }
    },
    error: (err) => {
      console.error('Error:', err);
      this.errorMsg.set("Whoops, wrong PIN. Please try again.")
      
      // تفضية الـ inputs في حالة error
      this.clearPinInputs();
    }
  })
}

// Function جديدة لتفضية الـ inputs
clearPinInputs(): void {
  // تفضية الـ array
  this.pin = ['', '', '', ''];
  
  // تفضية الـ input fields نفسها
  this.pinInputs.forEach(input => {
    input.nativeElement.value = '';
  });
  
  // رجوع الـ focus للـ input الأول
  setTimeout(() => {
    const firstInput = this.pinInputs.first?.nativeElement;
    if (firstInput) {
      firstInput.focus();
    }
  });
}
}





