import { Component, effect, ElementRef, HostListener, inject, OnInit, ViewChild } from '@angular/core';
import { Navbar } from "../navbar/navbar";

import { Home } from "../home/home";
import { RouterModule } from "@angular/router";
import { Shows } from "../shows/shows";
import { Movies } from "../movies/movies";
import { MyList } from "../my-list/my-list";
import { Footer } from "../footer/footer";
import { MediaService } from '../movie/services/media-service';
import { StorageService } from '../../../shared/services/storageService/storage-service';
import { CommonModule } from '@angular/common';
import { Ragchat, RagMessageResponse } from './ragchat';
import { VerifyLockService } from '../../../shared/verify-locked-profile/verify-lock.service';
import { VerifyLockedProfile } from "../../../shared/verify-locked-profile/verify-locked-profile";



@Component({
  selector: 'app-layout',
  imports: [Navbar, RouterModule, Footer, CommonModule, VerifyLockedProfile],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout implements OnInit{
  messages: { text: string, type: 'user' | 'bot' | 'loading' }[] = [];
  @ViewChild('aiFab') fab!: ElementRef;
  @ViewChild('aiChatWindow') chatWindow!: ElementRef;
  @ViewChild('chatMessages') chatMessages!: ElementRef;
  @ViewChild('chatInput') chatInput!: ElementRef;

  verifyProfileLockService = inject(VerifyLockService)
x = true
  isShowVerifyProfileLock = this.verifyProfileLockService.isShowVerifyProfileLock 
 ngOnInit(): void {
  const profileId =  this.storageService.getProfileId()
  console.log("from layout");
  
  this.getAllWishListIds(profileId!)
  
 }
 mediaService = inject(MediaService);
 storageService  = inject(StorageService)
 ragservice = inject(Ragchat);

 constructor(){
  effect(()=>{
    this.isShowVerifyProfileLock()
  })
 }


  getAllWishListIds(profileId:string){
    this.mediaService.getMyList(profileId).subscribe({
      next:(res)=>{
      //    let tvShowsIds :string[]=[]
      //   let moviesIds : string[] = []
      //  tvShowsIds = res.Data.TvShows.map((m)=>m.Id)
      //   moviesIds = res.Data.Movies.map((m)=>m.Id)
      //     let allWishlistIds = [...tvShowsIds , ...moviesIds]
      //   this.mediaService.wishListMediaIds.set(allWishlistIds)
      //   console.log(this.mediaService.wishListMediaIds());
        
      },
      error:(err)=>{
        console.log(err);
        
      }
    })
  }




   openChat() {
    
    this.chatWindow.nativeElement.classList.add('open');
    this.fab.nativeElement.style.opacity = '0';
    this.fab.nativeElement.style.pointerEvents = 'none';
  }

  closeChat() {
    this.chatWindow.nativeElement.classList.remove('open');
    setTimeout(() => {
      this.fab.nativeElement.style.opacity = '1';
      this.fab.nativeElement.style.pointerEvents = 'all';
    }, 300);
  }

   // Add Message to UI
  addMessage(text: string, type: 'user' | 'bot') {
    this.messages.push({ text, type });
    this.scrollToBottom();
  }

  // Add Loading Indicator
  addLoading() {
    this.messages.push({ text: '...', type: 'loading' });
    this.scrollToBottom();
  }

  removeLoading() {
    const index = this.messages.findIndex(m => m.type === 'loading');
    if (index !== -1) {
      this.messages.splice(index, 1);
    }
  }

  scrollToBottom() {
    setTimeout(() => {
      this.chatMessages.nativeElement.scrollTop = this.chatMessages.nativeElement.scrollHeight;
    }, 50);
  }

  async sendMessage() {
    const text = this.chatInput.nativeElement.value.trim();
    if (!text) return;

    this.addMessage(text, 'user');
    this.chatInput.nativeElement.value = '';

    this.addLoading();


    const payload = {
  UserText: text
};

    try {
      
      this.ragservice.sendMessage(payload).subscribe({
        next: (data:RagMessageResponse) => {
          this.removeLoading();
          if (data.success) {
            this.addMessage(data.answer, 'bot');
          } else {
            this.addMessage("I'm having trouble connecting right now. Please try again later.", 'bot');
          }
        }
      })
      

     

    } catch (error) {
      this.removeLoading();
      this.addMessage("Sorry, something went wrong. Please check your connection.", 'bot');
      console.error(error);
    }
  }
}
