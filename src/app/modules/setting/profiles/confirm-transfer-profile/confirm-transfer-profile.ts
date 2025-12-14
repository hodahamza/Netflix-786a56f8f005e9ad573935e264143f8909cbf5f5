import { Component, inject, OnInit } from '@angular/core';
import { Navbar } from "../../shared/navbar/navbar";
import { StorageService } from '../../../shared/services/storageService/storage-service';
import { FormsModule } from '@angular/forms';
import { SettingService } from '../../services/setting.service';

@Component({
  selector: 'app-confirm-transfer-profile',
  imports: [Navbar , FormsModule],
  templateUrl: './confirm-transfer-profile.html',
  styleUrl: './confirm-transfer-profile.css',
})
export class ConfirmTransferProfile implements OnInit{
  private storageService = inject(StorageService)
  private SettingService = inject(SettingService)
  userProfile :string|null= ''
  inputValue :string = ''
  ngOnInit(): void {
    this.userProfile = this.storageService.getProfileId();
    console.log(this.userProfile);
    console.log(this.inputValue);
    
    
  }
onTransfer(){
  console.log(this.inputValue);
  this.SettingService.transferProfile(this.userProfile! , this.inputValue).subscribe({
    next:(res)=>{
      console.log(res);
      
    },
    error:(err)=>{
      console.log(err);
      
    }
  })
  
}
}
