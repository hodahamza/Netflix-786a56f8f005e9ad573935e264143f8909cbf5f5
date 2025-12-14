import { Component, inject, OnInit, signal, computed, ViewEncapsulation } from '@angular/core';
import { MediaService } from '../../../movie/services/media-service';
import { IMovie } from '../../../movie/interfaces/imovie-response';
import { ITvshow } from '../../../movie/interfaces/itvshow-response';
import { forkJoin } from 'rxjs';
import { MediaCard } from '../../../movie/media-card/media-card';
import { BtnsService } from '../../../movie/services/btns-service';
import { Modal } from '../../../movie/media-modal/media-modal';
import { StorageService } from '../../../../../shared/services/storageService/storage-service';
import { NavigationStart, Router } from '@angular/router';
import { PreviousRouteService } from '../../../../../shared/services/previousRoute/previous-route-service';
import { NavService } from '../../../navbar/nav-service';

interface DropdownItem {
  value: string;
  label: string;
}

@Component({
  selector: 'app-browse-by-languages',
  imports: [ MediaCard, Modal],
  templateUrl: './browse-by-languages.html',
  styleUrl: './browse-by-languages.css',
  encapsulation: ViewEncapsulation.None
})
export class LanguageBrowse implements OnInit {
  private mediaService = inject(MediaService);
  private btnsService = inject(BtnsService);
  private storageService = inject(StorageService);
  private navService = inject(NavService);
  
  openDropdown: string | null = null;
  showModal = signal<boolean | undefined>(undefined);
  
  // Default filters
  selectedLanguage = signal<string>('en');  
  selectedSort = signal<string>('suggestions');
  
  // Original data (unfiltered)
  private originalMediaData = signal<(IMovie | ITvshow)[]>([]);
  
  // Computed: Filtered and sorted data
  allMediaData = computed(() => {
    let media = [...this.originalMediaData()];
    
    // 1. Filter by language
    const languageValue = this.selectedLanguage();
    if (languageValue !== 'all') {
      media = media.filter(item => {
        const itemLanguage = item.Language?.toLowerCase();
        return itemLanguage === languageValue.toLowerCase();
      });
    }
    
    // 2. Sort
    const sortValue = this.selectedSort();
    if (sortValue !== 'all') {
      media = this.sortMedia(media, sortValue);
    }
    
    return media;
  });

  // Dropdown options
  languageOptions: DropdownItem[] = [
    { value: 'en', label: 'English' },
    { value: 'fr', label: 'French' },
    { value: 'zh', label: 'Chinese' },
    { value: 'tr', label: 'Turkish' },
    { value: 'th', label: 'Thai' },
    { value: 'fi', label: 'Finnish' },
    { value: 'es', label: 'Spanish' },
    { value: 'ja', label: 'Japanese' },
    { value: 'cn', label: 'Chinese' },
    { value: 'ko', label: 'Korean' },
  ];

  sortOptions: DropdownItem[] = [
    { value: 'suggestions', label: 'Suggestions for you' },
    { value: 'year', label: 'Year Released' },
    { value: 'az', label: 'A-Z' },
    { value: 'za', label: 'Z-A' },
  ];

  constructor(private router: Router, private prevRouteService: PreviousRouteService) {
    // Close dropdown when clicking outside
    document.addEventListener('click', (event) => {
      const target = event.target as HTMLElement;
      if (!target.closest('.dropdown')) {
        this.openDropdown = null;
      }
    });

    this.router.events.subscribe((event) => {
      if (event instanceof NavigationStart) {
        const nextUrl = event.url;
        if (!nextUrl.includes('/movies')) {
          this.storageService.removeModalInfo();
        }
      }
    });
  }

  ngOnInit(): void {
    // Modal setup
    this.showModal = this.btnsService.isOpneModal;
    const modalInfo = this.storageService.getModalInfo;
    console.log('from language', modalInfo);
    this.showModal.set(modalInfo?.showingModal);
    console.log('show modal', this.showModal());
    this.navService.isHomeNav.set(false);
    // Fetch all media data
    this.getAllMedia();
  }

  onCloseModal() {
    this.showModal.set(false);
    this.btnsService.isOpneModal.set(false);
  }

  onInfoBtnClicked(mediaObj: IMovie | ITvshow) {
    // console.log('info button clicked');
    // this.btnsService.isOpneModal.set(true);
    // this.showModal.set(true);
    // const id = mediaObj.Id;
    // const type = mediaObj.Type;
    // const genreId = mediaObj.GenresNames[0].Id;
    // this.btnsService.updateModalMediaInfo(id, type, genreId, true);
  }

  toggleDropdown(dropdown: string, event: Event): void {
    event.stopPropagation();
    this.openDropdown = this.openDropdown === dropdown ? null : dropdown;
  }

  selectItem(dropdown: string, label: string): void {
    switch (dropdown) {
      case 'language':
        const languageOption = this.languageOptions.find(opt => opt.label === label);
        if (languageOption) {
          this.selectedLanguage.set(languageOption.value);
          console.log('Selected Language:', languageOption.value, label);
        }
        break;
      case 'sort':
        const sortOption = this.sortOptions.find(opt => opt.label === label);
        if (sortOption) {
          this.selectedSort.set(sortOption.value);
          console.log('Selected Sort:', sortOption.value, label);
        }
        break;
    }
    this.openDropdown = null;
  }

  getSelectedLanguageLabel(): string {
    const currentValue = this.selectedLanguage(); 
    const selected = this.languageOptions.find(
      opt => opt.value === currentValue
    );
    return selected?.label || 'English';
  }

  getSelectedSortLabel(): string {
    const currentValue = this.selectedSort();
    const selected = this.sortOptions.find(
      opt => opt.value === currentValue
    );
    return selected?.label || 'Suggestions for you';
  }

  getAllMedia() {
    forkJoin({
      movies: this.mediaService.getAllMovies(),
      tvShows: this.mediaService.getAllTvShows(),
    }).subscribe(({ movies, tvShows }) => {
      const moviesData = movies.Data;
      const tvShowsData = tvShows.Data;
      const allData = [...moviesData, ...tvShowsData];

      console.log('All Media Data:', allData);
      console.log('Total items:', allData.length);
      
      this.originalMediaData.set(allData);
    });
  }
  
getSearchedData(){
  this.mediaService.searchMedia()
}
 
  private sortMedia(media: (IMovie | ITvshow)[], sortType: string): (IMovie | ITvshow)[] {
    const sorted = [...media];
    
    switch (sortType) {
      case 'suggestions':
        return sorted.sort(() => Math.random() - 0.5);

      case 'year':
        return sorted.sort((a, b) => {
          const yearA = a.ReleaseYear ? new Date(a.ReleaseYear).getFullYear() : 0;
          const yearB = b.ReleaseYear ? new Date(b.ReleaseYear).getFullYear() : 0;
          return yearB - yearA;
        });

      case 'az':
        return sorted.sort((a, b) => {
          const titleA = a.Title?.toLowerCase() || '';
          const titleB = b.Title?.toLowerCase() || '';
          return titleA.localeCompare(titleB);
        });

      case 'za':
        return sorted.sort((a, b) => {
          const titleA = a.Title?.toLowerCase() || '';
          const titleB = b.Title?.toLowerCase() || '';
          return titleB.localeCompare(titleA);
        });

      default:
        return sorted;
    }
  }
}