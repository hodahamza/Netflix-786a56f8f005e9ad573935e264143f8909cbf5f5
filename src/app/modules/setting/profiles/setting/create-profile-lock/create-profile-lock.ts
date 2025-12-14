import { pid } from "process";
import { ProfileService } from "../../../../Auth/services/profile";
import { StorageService } from "../../../../shared/services/storageService/storage-service";
import { Navbar } from "../../../shared/navbar/navbar";
import { Component, ElementRef, inject, OnDestroy, OnInit, QueryList, signal, ViewChildren } from '@angular/core';
import { Router } from "@angular/router";
import { ToasterService } from "../../../../shared/services/toaster/toaster.service";
import { PreviousRouteService } from "../../../../shared/services/previousRoute/previous-route-service";

@Component({
  selector: 'app-create-profile-lock',
  imports: [Navbar],
  templateUrl: './create-profile-lock.html',
  styleUrl: './create-profile-lock.css',
})
export class CreateProfileLock  implements OnInit , OnDestroy{
 
 private prevRoute = inject(PreviousRouteService)
  private ProfileService = inject(ProfileService);
  private storageService = inject(StorageService);
  private router = inject(Router);
  private toaster = inject(ToasterService);
  profileId = signal<string>('')
    @ViewChildren('pinInput') pinInputs!: QueryList<ElementRef>;
    errorMessage: string = '';
   ngOnInit(): void {
      const pId = this.storageService.getData('selectedProfile')
      if (pId) {
        this.profileId.set(pId)
      }
      console.log( 'idddddddddd ' ,this.profileId());
      
    }
  // دالة التعامل مع الإدخال (التركيز على الخانة التالية)
  onInput(event: Event, index: number) {
    const input = event.target as HTMLInputElement;
    const value = input.value;
    
    // التحقق من أن المدخل رقم فقط
    if (!/^\d$/.test(value)) {
      this.errorMessage = 'only numbers allowed';
      input.value = ''; // مسح القيمة الخاطئة
      
      setTimeout(() => {
        this.errorMessage = '';
      }, 1000);
      
      return;
    }
    
    // إزالة رسالة الخطأ عند الإدخال الصحيح
    this.errorMessage = '';
    
    if (value.length === 1) {
      if (index < this.pinInputs.length - 1) {
        // الانتقال للخانة التالية
        this.pinInputs.toArray()[index + 1]?.nativeElement.focus();
      }
    }
  }
  
  // دالة التعامل مع الحذف (العودة للخانة السابقة)
  onKeyDown(event: KeyboardEvent, index: number) {
    const input = event.target as HTMLInputElement;
    
    // إذا ضغط المستخدم Backspace والحقل فارغ، نعود للخلف
    if (event.key === 'Backspace' && input.value === '') {
      if (index > 0) {
        this.pinInputs.toArray()[index - 1]?.nativeElement.focus();
      }
    }
  }
  
  // دالة حفظ الـ PIN
  savePin() {
    // جمع القيم من كل الـ inputs
    const pinValues = this.pinInputs.toArray().map(input => input.nativeElement.value);
    
    const pin = pinValues.join('');
    
    // التحقق من أن المستخدم أدخل 4 أرقام
    if (pin.length !== 4) {
      this.errorMessage = 'Please enter all 4 digits';
      setTimeout(() => {
        this.errorMessage = '';
      }, 1000);
      return;
    }
    
    this.ProfileService.lockProfile(this.profileId() , pin).subscribe({
      next:(res)=>{console.log(res);
        this.toaster.success('profile Locked Successfully')
        this.router.navigate(['profile-settings'],{
          state:{
            selectedProfileId:this.profileId()
          }
        })
      },
      error:(err)=>{
        console.log(err);
        
      }
    })
    console.log('PIN saved:', pin);
    
   
  }
goBack(){
  this.router.navigate([`${this.prevRoute.getPreviousUrl()}`])
}

   ngOnDestroy(): void {
    this.storageService.deleteData("selectedProfileId")
  }
}