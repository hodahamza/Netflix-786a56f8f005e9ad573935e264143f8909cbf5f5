import { Component, inject, OnInit, signal } from '@angular/core';
import { SettingService } from '../../../services/setting.service';
import { StorageService } from '../../../../shared/services/storageService/storage-service';
import { HistoryItem } from './iview-activity';
import { DatePipe } from '@angular/common';
import { ProfileService } from '../../../../Auth/services/profile';
import { Navbar } from "../../../shared/navbar/navbar";


@Component({
  selector: 'app-view-activity',
  imports: [DatePipe, Navbar],
  templateUrl: './view-activity.html',
  styleUrl: './view-activity.css',
})
export class ViewActivity implements OnInit{
private SettingService= inject(SettingService)
private storageService = inject(StorageService)
private ProfileService = inject(ProfileService)
profileId = signal<string|null>(null)
profileViewActivity = signal<HistoryItem[]>([])
ProfileName = signal<string>('')

  ngOnInit(): void {

    this.profileId.set( this.storageService.getProfileId())
    console.log(this.profileId());
    
    if (this.profileId()) {
      this.getViewActivity(this.profileId()!);
      this.getCurrentProfile(this.profileId()!)
    }
  }

  getCurrentProfile(profileId:string){
    this.ProfileService.getProfileById(profileId).subscribe({
      next:(res)=>{
        console.log(res);
        this.ProfileName.set(res.Profile.ProfileName)
      },
      error:(err)=>{
        console.log(err);
        
      }
    })
  }
  getViewActivity(profileId:string){
    this.SettingService.GetViewActivity(profileId).subscribe({
      next:(res)=>{
        console.log(res);
        this.profileViewActivity.set(res.Data)
      },
      error:(err)=>{
        console.log(err);
        
      }
    })
  }


}
