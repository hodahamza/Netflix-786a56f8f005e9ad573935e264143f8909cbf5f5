import { Component, inject, OnInit, signal, OnDestroy, ViewEncapsulation } from '@angular/core';
import { MediaService } from '../../../movie/services/media-service';
import { StorageService } from '../../../../../shared/services/storageService/storage-service';
import { BtnsService } from '../../../movie/services/btns-service';
import { NavService } from '../../../navbar/nav-service';
import { IMovie } from '../../../movie/interfaces/imovie-response';
import { Subscription } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { CommonModule } from '@angular/common';
import { MediaCard } from "../../../movie/media-card/media-card";
import { Modal } from "../../../movie/media-modal/media-modal";
import { ITvshow } from '../../../movie/interfaces/itvshow-response';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, MediaCard, Modal],
  templateUrl: './search.html',
  styleUrl: './search.css',
  encapsulation: ViewEncapsulation.None
})
export class Search implements OnInit, OnDestroy {
  private mediaService = inject(MediaService);
  private btnsService = inject(BtnsService);
  private navService = inject(NavService);
  
  showModal = this.btnsService.isOpneModal;
  searchedResult = signal<(IMovie|ITvshow)[]>([]);
  searchQuery = signal<string>('');
  isLoading = signal<boolean>(false);
  
  private searchSubscription?: Subscription;

  ngOnInit(): void {
    // استرجاع آخر query من الـ Service عند البداية (للـ refresh)
    const initialQuery = this.navService.getSearchQuery();
    this.navService.isHomeNav.set(false);
    if (initialQuery) {
      this.searchQuery.set(initialQuery);
      // عمل search مباشرة للـ query المحفوظ
      this.getSearchResults(initialQuery);
    }
    
    // الاستماع للتغييرات في الـ search query من الـ NavService
    this.searchSubscription = this.navService.searchQuery$
      .pipe(
        debounceTime(300), // انتظار 300ms بعد آخر حرف
        distinctUntilChanged() // لو نفس القيمة متعملش API call
      )
      .subscribe(query => {
        this.searchQuery.set(query);
        console.log(this.searchQuery());
        
        if (query.trim()) {
          this.getSearchResults(query);
        } else {
          // لو فاضي، امسح النتائج
          this.searchedResult.set([]);
          this.isLoading.set(false);
        }
      });
  }

  getSearchResults(query: string) {
    if (!query.trim()) {
      this.searchedResult.set([]);
      return;
    }

    this.isLoading.set(true);
    
    this.mediaService.searchMedia(query).subscribe({
      next: (res) => {
        // console.log(res.Data.Movies);
        
        // const movies = res.Data.Movies;
        // const tvShows = res.Data.TvShows;
        // console.log(movies , tvShows);
        
        const allData = [...res.Data.Movies , ...res.Data.TvShows]
        // console.log(allData);
        
        this.searchedResult.set(allData);
        // this.isLoading.set(false);
        console.log('Search results:', this.searchedResult());
      },
      error: (err) => {
        console.error('Search error:', err);
        this.searchedResult.set([]);
        this.isLoading.set(false);
      }
    });
  }

  onCloseModal(){
    this.btnsService.isOpneModal.set(false);
  }
  
  ngOnDestroy(): void {
    // تنضيف الـ subscription عشان نمنع memory leaks
    if (this.searchSubscription) {
      this.searchSubscription.unsubscribe();
    }
  }
}