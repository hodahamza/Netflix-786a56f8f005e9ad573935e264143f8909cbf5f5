import { Component, inject } from '@angular/core';
import Swal from 'sweetalert2';
import { User } from '../../Interfaces/admin.modal';
import { UserService } from '../../Services/user.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-list',
  imports: [CommonModule],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList {
  users: User[] = [];
  loading = false;
  error: string | null = null;

  private userService = inject(UserService);
  private router = inject(Router);

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;
    this.userService.getAllUsers().subscribe({
      next: (response) => {
        console.log(response);
        if (response.Success) {
          this.users = response.Data;
        } else {
          this.error = response.Message;
        }
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load users';
        this.loading = false;
        console.error(err);
      },
    });
  }

  editUser(id: string): void {
    this.router.navigate(['/admin/users/edit', id]);
  }

  deleteUser(id: string): void {
    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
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
    }).then((result: any) => {
      if (result.isConfirmed) this.deleteUserConfirmed(id);
    });
  }

  deleteUserConfirmed(id: string): void {
    this.userService.deleteUser(id).subscribe({
      next: (response) => {
        if (response.Success) {
          this.loadUsers();
          Swal.fire({
            title: 'Deleted!',
            text: 'User deleted',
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
            text: response.Message || 'Failed to delete user',
          });
      },
      error: (err) => {
        Swal.fire({
          confirmButtonColor: '#e50914',
          cancelButtonColor: '#4d4d4d',
          background: '#1a1a1a',
          color: '#ffffff',
          customClass: {
            popup: 'swal-dark-popup',
            confirmButton: 'swal-confirm-btn',
            cancelButton: 'swal-cancel-btn',
          },
          icon: 'error',
          title: 'Error',
          text: 'Failed to delete user',
        });
        console.error(err);
      },
    });
  }

  blockUser(id: string): void {
    Swal.fire({
      title: 'Block user',
      input: 'textarea',
      inputLabel: 'Enter reason for blocking',
      inputPlaceholder: 'Reason',
      showCancelButton: true,
      confirmButtonText: 'Block',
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
      preConfirm: (value: any) => {
        if (!value || !value.trim()) Swal.showValidationMessage('Reason is required');
        return value;
      },
    }).then((result: any) => {
      if (result.isConfirmed) {
        const reason = result.value;
        this.userService.blockUser(id, { Blocked: true, Reason: reason }).subscribe({
          next: (response) => {
            if (response.Success) {
              Swal.fire({
                title: 'Blocked',
                text: 'User blocked successfully',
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
              this.loadUsers();
            } else
              Swal.fire({
                icon: 'error',
                title: 'Error',
                text: response.Message || 'Failed to block user',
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
              text: 'Failed to block user',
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
    });
  }
  unblockUser(id: string): void {
    Swal.fire({
      title: 'UnBlock user',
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
    }).then((result: any) => {
      if (result.isConfirmed) {
        this.userService.unBlockUser(id).subscribe({
          next: (response) => {
            if (response.Success) {
              Swal.fire({
                title: 'UnBlocked',
                text: 'User Unblocked successfully',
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
              this.loadUsers();
            } else
              Swal.fire({
                icon: 'error',
                title: 'Error',
                text: response.Message || 'Failed to Unblock user',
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
              text: 'Failed to unblock user',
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
    });
  }

  addUser(): void {
    this.router.navigate(['/admin/users/add']);
  }
}
