import { Component, inject } from '@angular/core';
import Swal from 'sweetalert2';
import { FormsModule } from '@angular/forms';
import { Cast, CreateCastRequest } from '../../Interfaces/admin.modal';
import { CastService } from '../../Services/cast.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cast-list',
  imports: [CommonModule, FormsModule],
  templateUrl: './cast-list.html',
  styleUrl: './cast-list.css',
})
export class CastList {
  cast: Cast[] = [];
  loading = false;
  error: string | null = null;

  newName = '';
  newPhoto = '';
  editModeId: string | null = null;
  editName = '';
  editPhoto = '';

  private castService = inject(CastService);

  ngOnInit(): void {
    this.loadCast();
  }

  loadCast(): void {
    this.loading = true;
    this.castService.getAllCast().subscribe({
      next: (res) => {
        console.log(res);
        if (res.Success) this.cast = res.Data;
        else this.error = res.Message;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.error = 'Failed to load cast';
        this.loading = false;
      },
    });
  }

  // opens a modal to add cast member; tests should call addCastFromData directly
  addCast(): void {
    Swal.fire({
      title: 'Add Cast Member',
      html:
        '<input id="swal-input1" class="swal2-input" placeholder="Name">' +
        '<input id="swal-input2" class="swal2-input" placeholder="Photo URL">',
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonColor: '#e50914',
      cancelButtonColor: '#4d4d4d',
      background: '#1a1a1a',
      color: '#ffffff',
      customClass: {
        popup: 'swal-dark-popup',
        confirmButton: 'swal-confirm-btn',
        cancelButton: 'swal-cancel-btn',
      },
      preConfirm: () => {
        const nameEl = document.getElementById('swal-input1') as HTMLInputElement;
        const photoEl = document.getElementById('swal-input2') as HTMLInputElement;
        if (!nameEl || !nameEl.value.trim()) {
          Swal.showValidationMessage('Name is required');
        }
        return { name: nameEl?.value?.trim(), photo: photoEl?.value?.trim() };
      },
    }).then((result: any) => {
      if (result.isConfirmed && result.value) {
        this.addCastFromData(result.value.name, result.value.photo);
      }
    });
  }

  // helper for tests
  addCastFromData(name: string, photo: string): void {
    if (!name || !name.trim()) {
      this.error = 'Name is required';
      return;
    }
    const req: CreateCastRequest = { Name: name.trim(), PhotoUrl: photo?.trim() };
    this.castService.createCast(req).subscribe({
      next: (res) => {
        if (res.Success) {
          this.cast.push(res.Data);
          this.newName = '';
          this.newPhoto = '';
        } else
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: res.Message || 'Failed to create cast member',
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
          text: 'Failed to create cast member',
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

  startEdit(c: Cast): void {
    this.editModeId = (c as any).Id || (c as any).Id || c.Name;
    this.editName = c.Name;
    this.editPhoto = c.PhotoUrl || '';
  }

  cancelEdit(): void {
    this.editModeId = null;
    this.editName = '';
    this.editPhoto = '';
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
    this.castService.updateCast(id, { Name: name, PhotoUrl: this.editPhoto.trim() }).subscribe({
      next: (res) => {
        if (res.Success) {
          const idx = this.cast.findIndex((x) => (x as any).Id === id || x.Name === id);
          if (idx >= 0) {
            this.cast[idx].Name = name;
            this.cast[idx].PhotoUrl = this.editPhoto.trim();
          }
          this.cancelEdit();
        } else
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: res.Message || 'Failed to update cast member',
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
          text: 'Failed to update cast member',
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

  deleteCast(id: string): void {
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
        this.deleteCastConfirmed(id);
      }
    });
  }

  deleteCastConfirmed(id: string): void {
    this.castService.deleteCast(id).subscribe({
      next: (res) => {
        if (res.Success) {
          this.cast = this.cast.filter((x) => ((x as any).Id || x.Name) !== id);
          Swal.fire({
            title: 'Deleted!',
            text: 'Cast member deleted',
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
            text: res.Message || 'Failed to delete cast member',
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
          text: 'Failed to delete cast member',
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

  getId(c: Cast): string {
    return (c as any).Id || c.Name;
  }
}
