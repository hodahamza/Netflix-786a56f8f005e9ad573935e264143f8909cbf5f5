import { Component, inject } from '@angular/core';

import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth';
import { StorageService } from '../../../shared/services/storageService/storage-service';
import { LoginResponse } from '../../interfaces/ilogin';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-with-password',
  imports: [RouterLink, FormsModule],
  templateUrl: './login-with-password.html',
  styleUrl: './login-with-password.css',
})
export class LoginWithPassword {
  private router = inject(Router);
  private _authService = inject(AuthService);
  private storage = inject(StorageService);
  userEmail = this._authService.userEmail;

  onSubmit(email: string, password: string) {
    console.log('from logTS', email, password);
    const loginData = { email, password };
    this.storage.saveEmail(email)
    this._authService.loginWithEmailAndPassword(loginData).subscribe({
      next: (res: LoginResponse) => {
        this.storage.saveUser(res);
        this._authService.computeUserData(res.Data?.AccessToken);
        this.navigateByRole();
      },
      error: (err) => {
        console.log(err);
      },
      complete: () => {
        console.log('completed');
      },
    });
  }

  navigateByRole() {
    if (this._authService.isAdmin) {
      this.router.navigateByUrl('/admin');
    } else {
      this.router.navigateByUrl('/profile');
    }
  }
}
