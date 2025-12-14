import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { MovieService } from '../../Services/movie.service';
import { Movie } from '../../Interfaces/admin.modal';

@Component({
  selector: 'app-movie-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './movie-list.html',
  styleUrl: './movie-list.css',
})
export class MovieList implements OnInit {
  movies: Movie[] = [];
  displayMovies: Movie[] = [];
  loading = false;
  error: string | null = null;
  selectedFeature: string = 'all';

  private movieService = inject(MovieService);
  private router = inject(Router);

  ngOnInit(): void {
    this.loadMovies();
  }

  /**
   * Load all movies from the service
   */
  loadMovies(): void {
    this.loading = true;
    this.error = null;

    this.movieService.getAllMovies().subscribe({
      next: (response) => {
        if (response.Success) {
          this.movies = response.Data;
          this.displayMovies = this.movies;
        } else {
          this.error = response.Message || 'Failed to load movies';
        }
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load movies. Please try again.';
        this.loading = false;
        console.error('Error loading movies:', err);
      },
    });
  }

  /**
   * Navigate to edit movie page
   */
  editMovie(id: string): void {
    this.router.navigate(['/admin/movies/edit', id]);
  }

  /**
   * Delete movie with confirmation
   */
  deleteMovie(id: string): void {
    Swal.fire({
      title: 'Delete Movie?',
      text: 'This action cannot be undone. The movie will be permanently removed from your catalog.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#e50914',
      cancelButtonColor: '#4d4d4d',
      confirmButtonText: 'Yes, Delete',
      cancelButtonText: 'Cancel',
      background: '#1a1a1a',
      color: '#ffffff',
      customClass: {
        popup: 'swal-dark-popup',
        confirmButton: 'swal-confirm-btn',
        cancelButton: 'swal-cancel-btn',
      },
    }).then((result) => {
      if (result.isConfirmed) {
        this.deleteMovieConfirmed(id);
      }
    });
  }

  /**
   * Execute movie deletion
   */
  private deleteMovieConfirmed(id: string): void {
    // Show loading state
    Swal.fire({
      title: 'Deleting...',
      text: 'Please wait',
      allowOutsideClick: false,
      allowEscapeKey: false,
      allowEnterKey: false,
      showConfirmButton: false,
      background: '#1a1a1a',
      color: '#ffffff',
      didOpen: () => {
        Swal.showLoading();
      },
    });

    this.movieService.deleteMovie(id).subscribe({
      next: (response) => {
        if (response.Success) {
          this.loadMovies();
          Swal.fire({
            icon: 'success',
            title: 'Deleted!',
            text: 'Movie has been removed from your catalog.',
            confirmButtonColor: '#e50914',
            background: '#1a1a1a',
            color: '#ffffff',
            timer: 2000,
            timerProgressBar: true,
          });
        } else {
          Swal.fire({
            icon: 'error',
            title: 'Failed to Delete',
            text: response.Message || 'An error occurred while deleting the movie.',
            confirmButtonColor: '#e50914',
            background: '#1a1a1a',
            color: '#ffffff',
          });
        }
      },
      error: (err) => {
        console.error('Error deleting movie:', err);
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Failed to delete movie. Please try again.',
          confirmButtonColor: '#e50914',
          background: '#1a1a1a',
          color: '#ffffff',
        });
      },
    });
  }

  /**
   * Navigate to add movie page
   */
  addMovie(): void {
    this.router.navigate(['/admin/movies/add']);
  }

  /**
   * Get count of featured movies
   */
  getFeaturedCount(): number {
    return this.movies.filter((movie) => movie.IsFeatured).length;
  }
  getFeaturedMovies() {
    this.displayMovies = this.movies.filter((movie) => movie.IsFeatured);
    this.selectedFeature = 'feature';
  }
  getAllMovies() {
    this.displayMovies = this.movies;
    this.selectedFeature = 'all';
  }

  sortMovies(event: any) {
    const sortType = event.target.value;
    console.log(true);
    switch (sortType) {
      // ❗ No createdAt in interface → use reverse as "recent"
      case 'recent':
        this.displayMovies = [...this.movies].reverse();
        break;

      case 'az':
        this.displayMovies.sort((a: Movie, b: Movie) => a.Title.localeCompare(b.Title));
        break;

      case 'za':
        this.displayMovies.sort((a: Movie, b: Movie) => b.Title.localeCompare(a.Title));
        break;

      case 'year_new':
        this.displayMovies.sort((a: Movie, b: Movie) => b.ReleaseYear - a.ReleaseYear);
        break;

      case 'year_old':
        this.displayMovies.sort((a: Movie, b: Movie) => a.ReleaseYear - b.ReleaseYear);
        break;

      default:
        break;
    }
  }
}
