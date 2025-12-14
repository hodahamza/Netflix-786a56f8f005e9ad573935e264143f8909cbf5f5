import { Component, ElementRef, Renderer2, AfterViewInit, OnDestroy, inject, HostBinding, output, input, Inject, PLATFORM_ID, HostListener, OnInit, ViewChild, signal, ViewChildren, QueryList } from '@angular/core';
import { NavService } from './nav-service';
import { isPlatformBrowser } from '@angular/common';
import { MediaService } from '../movie/services/media-service';
import { IGenre } from '../movie/interfaces/imovie-response';
import { GenreService } from '../movie/services/genre-service';
import { PROFILE_KEY, StorageService } from '../../../shared/services/storageService/storage-service';
import { Router, RouterLink } from "@angular/router";
import { Unsubscribable } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { PreviousRouteService } from '../../../shared/services/previousRoute/previous-route-service';
import { ProfileResponse, ProfileService } from '../../../Auth/services/profile';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class Navbar implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('searchInput') searchInput!: ElementRef<HTMLInputElement>;
  navService = inject(NavService);
  mediaService = inject(MediaService);
  genreService = inject(GenreService);
  storageService = inject(StorageService);
  router = inject(Router);
  previousRouteService = inject(PreviousRouteService);
  private ProfilesService = inject(ProfileService);

  // isShowVerifyProflleLock = this.navService.isShowVerifyProfileLock
  scrollSubscription: Unsubscribable | undefined;
  subHeaderTitle = this.navService.subHeaderTitle;
  isHomeNav = this.navService.isHomeNav;
  isShowSubHeader = this.navService.isShowSubHeader;
 allPorfiles =  signal<ProfileResponse[]|null>(null); 
  otherPorfiles =  signal<ProfileResponse[]|null>(null); 
 userProfileId = this.storageService.getProfileId() 
 scrolled = false;
  isOpen = false;
  isBrowser!: boolean;

  // للـ Search functionality
  isSearchOpen = false;
  searchQuery = '';

  genres: IGenre[] = [];

  constructor(@Inject(PLATFORM_ID) platformId: Object , private renderer: Renderer2) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit(): void {
    console.log('Navbar initialized, isBrowser=', this.isBrowser);
    this.getAllGenres();
    this.getAllProfiles();
    
    // استرجاع الـ search query من الـ Service عند البداية
    const savedQuery = this.navService.getSearchQuery();
    if (savedQuery) {
      this.searchQuery = savedQuery;
      this.isSearchOpen = true; // فتح الـ search box
      console.log('Restored search query in navbar:', savedQuery);
    }
  }


  ngAfterViewInit(): void {
    if (this.isBrowser) {
      document.body.addEventListener('scroll', this.onBodyScrollHandler);
    }

    

    
  }

   onProfileClick( profile:ProfileResponse) {
    console.log('iiiiiiiiiiiiiiiiid',profile);
    
    
    
    console.log(profile.IsLocked);
    
    if (profile.IsLocked) {
      this.router.navigate(['verifyLockedProfile'],{
        state:{
          profileId :profile.Id,
          profileName:profile.ProfileName
        }
      })
      // this.isShowVerifyProflleLock.set(true)
      // this.navService.isShowVerifyProfileLock.set(true);
    }
    else{

      console.log('proooooooofile Id' , );
      this.storageService.setData(PROFILE_KEY , profile.Id)
      this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigateByUrl('/layout');
    });
    }
    
  }
 
  onBodyScrollHandler = () => {
    this.scrolled = document.body.scrollTop > 50;
  };

  // Toggle Search Box
  toggleSearch(): void {
    if (!this.isBrowser) return;
    
    this.isSearchOpen = !this.isSearchOpen;
    
    if (this.isSearchOpen) {
      // Focus على الـ input
      setTimeout(() => {
        this.searchInput?.nativeElement.focus();
      }, 100);
    } else {
      // لو قفل الـ search، امسح الـ query وارجع للصفحة السابقة
      this.searchQuery = '';
      this.navService.clearSearchQuery(); // استخدام clearSearchQuery
      
      // ارجع للـ URL السابق باستخدام PreviousRouteService
      const prevUrl = this.previousRouteService.getPreviousUrl();
      if (prevUrl && this.router.url.includes('/layout/search')) {
        this.router.navigateByUrl(prevUrl);
      }
    }
  }

  // Real-time search على كل تغيير في الـ input
  onSearchInput(): void {
    // حفظ الـ query في الـ Service
    this.navService.setSearchQuery(this.searchQuery);

    // لو فيه نص، روح لصفحة الـ search
    if (this.searchQuery.trim()) {
      if (!this.router.url.includes('/layout/search')) {
        this.router.navigate(['/layout/search']);
      }
    } else {
      // لو مسح كل حاجة، ارجع للصفحة السابقة باستخدام PreviousRouteService
      const prevUrl = this.previousRouteService.getPreviousUrl();
      
      // لو الـ previous URL هو media-play، روح home بدلاً من الرجوع
      if (prevUrl && prevUrl.includes('/media-play')) {
        this.router.navigateByUrl('/layout/home');
      } else if (prevUrl && !prevUrl.includes('/layout/search')) {
        this.router.navigateByUrl(prevUrl);
      }
    }
  }

  // Handle close search when clicking outside
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event): void {
    if (!this.isBrowser) return;

    const target = event.target as HTMLElement;
    const searchContainer = target.closest('.search-container');
    const dropdownBtn = target.closest('.genres-btn');

    // إغلاق الـ search لو الـ click بره
    if (!searchContainer && this.isSearchOpen) {
      this.isSearchOpen = false;
      this.searchQuery = '';
      this.navService.clearSearchQuery(); // استخدام clearSearchQuery
      
      // ارجع للصفحة السابقة باستخدام PreviousRouteService
      const prevUrl = this.previousRouteService.getPreviousUrl();
      if (prevUrl && this.router.url.includes('/layout/search') && !prevUrl.includes('/layout/search')) {
        this.router.navigateByUrl(prevUrl);
      }
    }

    // إغلاق الـ dropdown
    if (!dropdownBtn) {
      this.isOpen = false;
    }
  }

  toggleDropdown(event: Event): void {
    if (!this.isBrowser) return;
    event.stopPropagation();
    this.isOpen = !this.isOpen;
  }

  selectGenre(genreId: string): void {
    if (!this.isBrowser) return;

    this.isOpen = false;
    this.genreService.genreId.set(genreId);
    this.storageService.saveFilterGenreId(genreId);
  }

  getAllGenres() {
    this.mediaService.getGenres().subscribe({
      next: (res) => {
        this.genres = res.Data;
      }
    });
  }
 private getAllProfiles(){
    this.ProfilesService.getUserProfiles().subscribe({

      next:(res)=>{
        this.allPorfiles.set(res);
        const otherPro = res.filter((p)=>p.Id!=this.userProfileId)
        this.otherPorfiles.set(otherPro)
        console.log('otherrrrrrrrrrrs', this.otherPorfiles());
      },
      error:(err)=>{
        console.log(err);
        
      }
    })
  }
  getProfileImage(name: string): string {
    const avatars = [
      './assets/profileImages/Netflix-avatar.png',
      './assets/profileImages/netflix3.jpg',
      './assets/profileImages/netflix4.jpg',
      './assets/profileImages/netflix2.jpg',
    ];

    const hash = name.split('').reduce((a, b) => {
      a = (a << 5) - a + b.charCodeAt(0);
      return a & a;
    }, 0);

    return avatars[Math.abs(hash) % avatars.length];
  }

 
  

  
   OnTransferProfile(){
    const userprofile=this.allPorfiles()?.find(p=>p.Id==this.userProfileId)
    const profile= {
      img:this.getProfileImage(userprofile?.ProfileName as string),
      name:userprofile?.ProfileName,
      id:userprofile?.Id
    }
    console.log(profile);
    
    this.router.navigate(['/transferProfile'] , {
      state:profile
    })
  }
  isProfileDropdownOpen = false;

// أضف الـ methods دول في آخر الـ class قبل ngOnDestroy
showProfileDropdown(): void {
  if (!this.isBrowser) return;
  this.isProfileDropdownOpen = true;
}
timeOut:any;
hideProfileDropdown(): void {
  if (!this.isBrowser) return;
 this.timeOut = setTimeout(()=>{
    this.isProfileDropdownOpen = false;

  },1000)
}
dropDownHovered(): void {
  if (!this.isBrowser) return;
  clearTimeout(this.timeOut)
  this.isProfileDropdownOpen = true;
}
dropDownMouseLeave(){
  this.isProfileDropdownOpen =false
}

  ngOnDestroy(): void {
    try {
      if (this.isBrowser) {
        document.body.removeEventListener('scroll', this.onBodyScrollHandler);
      }
    } catch (e) {
      // ignore
    }
  }
}