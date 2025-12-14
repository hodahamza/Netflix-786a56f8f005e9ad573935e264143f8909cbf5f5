import { Component, inject, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators, AbstractControl, ValidationErrors, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router} from '@angular/router';
import { SettingService, updatePasswordRequest, updatePasswordResponse } from '../../setting/services/setting.service';
import { ToasterService } from '../services/toaster/toaster.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Navbar } from "../../setting/shared/navbar/navbar";
import { AuthService } from '../../Auth/services/auth';

@Component({
  selector: 'app-reset-password',
  imports: [RouterLink, ReactiveFormsModule, CommonModule, FormsModule, Navbar],
  templateUrl: './reset-password.html',
  styleUrl: './reset-password.css',
})
export class ResetPassword implements OnInit{

settingservice = inject(SettingService);
  private router = inject(Router)
  private toaster = inject(ToasterService);
  private AuthService = inject(AuthService);
  private activatedRoute = inject(ActivatedRoute)
  email:string ='';
  token:string = '';
  
  
  ngOnInit(): void {
    this.activatedRoute.queryParams.subscribe(
      params=>{
        this.email = params['email']
        this.token = params['token']
      }
    )
    
    
    
    
  }
  passwordForm = new FormGroup(
    {
     
      newPassword: new FormControl<string>('', {
        nonNullable: true,
        validators: [Validators.required, Validators.minLength(6), Validators.maxLength(60)],
      }),
      confirmPassword: new FormControl<string>('', {
        nonNullable: true,
        validators: [Validators.required],
      }),
    },
    this.passwordsMatchValidator
  );


  get newPassword() {
    return this.passwordForm.get('newPassword')?.value;
  }

  // Compute if passwords mismatch using Angular signals
  private passwordsMatchValidator(group: AbstractControl): ValidationErrors | null {
    const newPass = group.get('newPassword')?.value;
    const confirm = group.get('confirmPassword')?.value;

    if (!newPass || !confirm) return null; // avoid false error on empty form

    return newPass === confirm ? null : { mismatch: true };
  }

  // Submit Handler
  onSubmit() {
    if (this.passwordForm.invalid) {
      this.passwordForm.markAllAsTouched();
      return;
    }
    
    console.log(this.newPassword);
    console.log(this.email , this.token);
    this.AuthService.resetPassword(  this.email ,this.newPassword!, this.token).subscribe({
      next:(res)=>{
        console.log(res);
        this.toaster.success('Password reset successfully');
        this.router.navigate(['login/login-password'])
        
      },
      error:(err)=>{
        console.log(err);
        
      }

    })
    
  }

  
    
  
  onCancel() {
    this.passwordForm.reset();
  }
}
