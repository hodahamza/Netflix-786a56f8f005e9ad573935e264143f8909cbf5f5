import { Component, inject } from '@angular/core';
import Swal from 'sweetalert2';
import { TvShow } from '../../Interfaces/admin.modal';
import { TVShowService } from '../../Services/tvshow.service';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-tv-show-list',
  imports: [CommonModule, FormsModule],
  templateUrl: './tv-show-list.html',
  styleUrl: './tv-show-list.css',
})
export class TvShowList {
  tvShows: TvShow[] = [];
  allTvShows: TvShow[] = [];
  loading = false;
  error: string | null = null;
  searchTerm: string = '';

  private tvShowService = inject(TVShowService);
  private router = inject(Router);

  ngOnInit(): void {
    this.loadTvShows();
  }

  loadTvShows(): void {
    this.loading = true;
    this.tvShowService.getAllTvShows().subscribe({
      next: (response) => {
        if (response.Success) {
          this.allTvShows = response.Data;
          this.tvShows = this.allTvShows;
        } else {
          this.error = response.Message;
        }
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load TV shows';
        this.loading = false;
        console.error(err);
      },
    });
  }

  editTvShow(id: string): void {
    this.router.navigate(['/admin/tv-shows/edit', id]);
  }

  deleteTvShow(event: Event, id: string): void {
    event.stopPropagation();
    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, Delete',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#e50914',
      cancelButtonColor: '#4d4d4d',
      background: '#1a1a1a',
      color: '#ffffff',
      customClass: {
        popup: 'swal-dark-popup',
        confirmButton: 'swal-confirm-btn',
        cancelButton: 'swal-cancel-btn',
      },
    }).then((result: any) => {
      if (result.isConfirmed) this.deleteTvShowConfirmed(id);
    });
  }

  deleteTvShowConfirmed(id: string): void {
    this.tvShowService.deleteTvShow(id).subscribe({
      next: (response) => {
        if (response.Success) {
          this.loadTvShows();
          Swal.fire({
            title: 'Deleted!',
            text: 'TV show was deleted',
            icon: 'success',
            confirmButtonColor: '#e50914',
            cancelButtonColor: '#4d4d4d',
            background: '#1a1a1a',
            color: '#ffffff',
            customClass: {
              popup: 'swal-dark-popup',
              confirmButton: 'swal-confirm-btn',
              cancelButton: 'swal-cancel-btn',
            },
          });
        } else
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: response.Message || 'Failed to delete TV show',
            confirmButtonColor: '#e50914',
            cancelButtonColor: '#4d4d4d',
            background: '#1a1a1a',
            color: '#ffffff',
            customClass: {
              popup: 'swal-dark-popup',
              confirmButton: 'swal-confirm-btn',
              cancelButton: 'swal-cancel-btn',
            },
          });
      },
      error: (err) => {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Failed to delete TV show',
          confirmButtonColor: '#e50914',
          cancelButtonColor: '#4d4d4d',
          background: '#1a1a1a',
          color: '#ffffff',
          customClass: {
            popup: 'swal-dark-popup',
            confirmButton: 'swal-confirm-btn',
            cancelButton: 'swal-cancel-btn',
          },
        });
        console.error(err);
      },
    });
  }

  addTvShow(): void {
    this.router.navigate(['/admin/tv-shows/add']);
  }

  searchTvShows() {
    const term = this.searchTerm.toLowerCase().trim();

    if (!term) {
      this.tvShows = [...this.allTvShows]; // رجع الأصل
      return;
    }

    this.tvShows = this.allTvShows.filter((show) => show.Title.toLowerCase().includes(term));
  }

  openSeasons(Id: any) {
    this.router.navigate(['/admin/tv-shows', Id, 'seasons']);
  }
}
