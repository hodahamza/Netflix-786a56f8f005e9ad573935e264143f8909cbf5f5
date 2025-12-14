import { Injectable, signal, inject } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { filter } from 'rxjs/operators';
import { StorageService } from '../../../shared/services/storageService/storage-service';

@Injectable({
  providedIn: 'root',
})
export class NavService {
  private storageService = inject(StorageService);
  private router = inject(Router);
  
 
  isHomeNav = signal<boolean>(false);
  isShowSubHeader = signal<boolean>(true);
  subHeaderTitle = signal<string>('');
  
  // استخدام BehaviorSubject عشان الـ real-time updates
  private searchQuerySubject = new BehaviorSubject<string>('');
  public searchQuery$ = this.searchQuerySubject.asObservable();
  
  private readonly SEARCH_QUERY_KEY = 'searchQuery';

  constructor() {
    // استرجاع الـ search query من localStorage عند البداية
    const savedQuery = this.storageService.getPrevRoute(this.SEARCH_QUERY_KEY);
    if (savedQuery) {
      this.searchQuerySubject.next(savedQuery);
      console.log('Restored search query from storage:', savedQuery);
    }
    
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        const url = event.urlAfterRedirects;

        if (url.startsWith('/layout/movies')) {
          this.isShowSubHeader.set(true);
          this.subHeaderTitle.set('Movies');
        }
        else if (url.startsWith('/layout/tvshows')) {
          this.isShowSubHeader.set(true);
          this.subHeaderTitle.set('TV Shows');
        }
        else {
          this.isShowSubHeader.set(false);
        }
      });
  }

  // Method لحفظ الـ search query
  setSearchQuery(query: string): void {
    this.searchQuerySubject.next(query);
    
    // حفظ في localStorage
    if (query.trim()) {
      this.storageService.savePrevRoute(this.SEARCH_QUERY_KEY, query);
    } else {
      // لو فاضي، امسح من localStorage
      this.storageService.removePrevRoute(this.SEARCH_QUERY_KEY);
    }
  }

  // Method لقراءة الـ search query الحالي
  getSearchQuery(): string {
    return this.searchQuerySubject.value;
  }
  
  // Method لمسح الـ search query
  clearSearchQuery(): void {
    this.searchQuerySubject.next('');
    this.storageService.removePrevRoute(this.SEARCH_QUERY_KEY);
  }
}