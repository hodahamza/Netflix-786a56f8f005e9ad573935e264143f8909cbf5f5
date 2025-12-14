import { Component, inject, OnInit, signal } from '@angular/core';
import { StorageService } from '../services/storageService/storage-service';
import { AuthService } from '../../Auth/services/auth';
import { FormsModule } from '@angular/forms';
import { ToasterService } from '../services/toaster/toaster.service';

@Component({
  selector: 'app-forget-password',
  imports: [FormsModule],
  templateUrl: './forget-password.html',
  styleUrl: './forget-password.css',
})
export class ForgetPassword  implements OnInit{

  private storageService = inject(StorageService);
  private AuthService = inject(AuthService);
  private toaster = inject(ToasterService);
    
  email = signal<string|null>(this.storageService.getEmail);
  ngOnInit(): void {
    console.log(this.email());
    
  }

  forgetPassword(email:string){
    this.AuthService.forgetPassword(email).subscribe({
      next:(res)=>{
        console.log(res);
        this.toaster.success(`An email have been sent to ${email}`)
      },
      error:(err)=>{
        console.log(err);
        
      }
    })

  }

}
