import { Component, computed, effect, Inject, inject, input, OnInit, output, PLATFORM_ID, signal } from '@angular/core';
import { IMovie } from '../interfaces/imovie-response';
import { ITvshow } from '../interfaces/itvshow-response';
import { MediaService } from '../services/media-service';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-add-to-list-btn',
  imports: [],
  templateUrl: './add-to-list-btn.html',
  styleUrl: './add-to-list-btn.css',
})
export class AddToListBtn implements OnInit{
  mediaService = inject(MediaService)
  isAddedToWishList = signal<boolean>(false);
  buttonClicked = output<string|null>()
  media = input<IMovie|ITvshow|null>(null);
  private profileId:string|null = ""
  
  wishListMediasIds = this.mediaService.wishListMediaIds



  constructor(@Inject(PLATFORM_ID) private platformId: Object){
    effect(()=>{
      this.isAddedToWishList.set(this.wishListMediasIds()?.includes(this.media()?.Id!)!)
      // console.log("forrrrrrrrrrrrrrrm add to",this.wishListMediasIds()?.includes(this.media()?.Id!));
      
    })
  };

    private isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }


  


  ngOnInit(): void {
    if (this.isBrowser()) {
      this.profileId = localStorage.getItem("user_profile_id")
    }

  }

  
  onAddToListClicked(event:Event){
    event.stopPropagation()
    event.preventDefault()
    // console.log("prooooooooooofile Id",this.profileId);
    // console.log(this.media());
    this.mediaService.addToMyList(this.profileId! ,this.media()?.Id! , this.media()?.Type! ).subscribe({
      next:(res)=>{
        console.log(res);
            this.isAddedToWishList.set(!this.isAddedToWishList());
            
      },
      error:(err)=>{
        console.log(err);
      
      }
    })
    
  }

  onRemoveFromListClicked(event:Event){
     event.stopPropagation()
    event.preventDefault()
    this.mediaService.removeFromMyList(this.profileId!,this.media()?.Id!).subscribe({
      next:(res)=>{
        //  console.log(res);
            this.isAddedToWishList.set(!this.isAddedToWishList());
            this.buttonClicked.emit(this.media()?.Id!)
      },
      error:(err)=>{
        console.log(err);
        
      }
    })
  }

 
}
