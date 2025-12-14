import { Component, inject } from '@angular/core';
import Swal from 'sweetalert2';
import { FormsModule } from '@angular/forms';
import { Genre, CreateGenreRequest, ApiResponse } from '../../Interfaces/admin.modal';
import { GenreService } from '../../Services/genre.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-genre-list',
  imports: [CommonModule, FormsModule],
  templateUrl: './genre-list.html',
  styleUrl: './genre-list.css',
})
export class GenreList {
  genres: Genre[] = [];
  loading = false;
  error: string | null = null;
  newName = '';
  editModeId: string | null = null;
  editName = '';

  private genreService = inject(GenreService);

  ngOnInit(): void {
    this.loadGenres();
  }

  loadGenres(): void {
    this.loading = true;
    this.genreService.getAllGenres().subscribe({
      next: (res) => {
        if (res.Success) this.genres = res.Data;
        else this.error = res.Message;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load genres';
        this.loading = false;
        console.error(err);
      },
    });
  }

  // open modal to add a genre (user-facing) — tests should call addGenreFromText directly
  addGenre(): void {
    Swal.fire({
      title: 'Add Genre',
      input: 'text',
      inputPlaceholder: 'Genre name',
      showCancelButton: true,
      confirmButtonText: 'Add',
      confirmButtonColor: '#e50914',
      cancelButtonColor: '#4d4d4d',
      background: '#1a1a1a',
      color: '#ffffff',
      customClass: {
        popup: 'swal-dark-popup',
        confirmButton: 'swal-confirm-btn',
        cancelButton: 'swal-cancel-btn',
      },
      preConfirm: (value: any) => {
        if (!value || !value.toString().trim()) {
          Swal.showValidationMessage('Name is required');
        }
        return value;
      },
    }).then((result: any) => {
      if (result.isConfirmed && result.value) {
        this.addGenreFromText(result.value.toString().trim());
      }
    });
  }

  // helper used by tests & modal
  addGenreFromText(name: string): void {
    if (!name) {
      this.error = 'Genre name is required.';
      return;
    }
    const req: CreateGenreRequest = { Name: name };
    this.genreService.createGenre(req).subscribe({
      next: (res) => {
        if (res.Success) {
          this.genres.push(res.Data);
          this.newName = '';
        } else {
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: res.Message || 'Failed to create genre',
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
        }
      },
      error: (err) => {
        console.error(err);
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Failed to create genre',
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
    });
  }

  startEdit(g: Genre): void {
    this.editModeId = (g as any).id || (g as any).Id || g.Name;
    this.editName = g.Name;
  }

  cancelEdit(): void {
    this.editModeId = null;
    this.editName = '';
  }

  saveEdit(id: string): void {
    const name = this.editName.trim();
    if (!name) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Name is required',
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
      return;
    }
    this.genreService.updateGenre(id, { Name: name }).subscribe({
      next: (res) => {
        if (res.Success) {
          const idx = this.genres.findIndex(
            (g) => (g as any).id === id || (g as any).Id === id || g.Name === id
          );
          if (idx >= 0) this.genres[idx].Name = name;
          this.cancelEdit();
        } else
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: res.Message || 'Failed to update genre',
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
        console.error(err);
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Failed to update genre',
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
    });
  }

  deleteGenre(id: string): void {
    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,

      confirmButtonText: 'Yes, delete it!',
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
      if (result.isConfirmed) {
        this.deleteGenreConfirmed(id);
      }
    });
  }

  // Performs the remote delete and local update (callable directly by tests)
  deleteGenreConfirmed(id: string): void {
    this.genreService.deleteGenre(id).subscribe({
      next: (res) => {
        if (res.Success) {
          this.genres = this.genres.filter(
            (g) => ((g as any).id || (g as any).Id || g.Name) !== id
          );
          Swal.fire({
            title: 'Deleted!',
            text: 'Genre was deleted',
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
        } else {
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: res.Message || 'Failed to delete genre',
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
        }
      },
      error: (err) => {
        console.error(err);
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Failed to delete genre',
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
    });
  }

  getId(g: Genre): string {
    return (g as any).id || (g as any).Id || g.Name;
  }
}
