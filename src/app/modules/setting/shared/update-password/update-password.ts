import { CommonModule } from '@angular/common';
import { Component, computed, inject, OnInit } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import {
  SettingService,
  updatePasswordRequest,
  updatePasswordResponse,
} from '../../services/setting.service';
import { ToasterService } from '../../../shared/services/toaster/toaster.service';

@Component({
  selector: 'app-update-password',
  imports: [RouterLink, ReactiveFormsModule, CommonModule, FormsModule],
  templateUrl: './update-password.html',
  styleUrl: './update-password.css',
})
export class UpdatePassword {
  settingservice = inject(SettingService);
  private router = inject(Router);
  private toaster = inject(ToasterService);

  passwordForm = new FormGroup(
    {
      currentPassword: new FormControl<string>('', {
        nonNullable: true,
        validators: [Validators.required],
      }),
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

  get oldPassword() {
    return this.passwordForm.get('currentPassword')?.value;
  }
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
    const updateRequest: updatePasswordRequest = {
      OldPassword: this.oldPassword ?? '',
      NewPassword: this.newPassword ?? '',
    };
    this.settingservice.updatePassword(updateRequest).subscribe({
      next: (res: updatePasswordResponse) => {
        console.log(res);
        this.router.navigate(['/settings']);
      },
    });
  }

  onCancel() {
    this.passwordForm.reset();
  }
}
