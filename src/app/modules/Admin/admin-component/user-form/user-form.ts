import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from '../../Services/user.service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-form',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './user-form.html',
  styleUrl: './user-form.css',
})
export class UserForm {
  userForm!: FormGroup;
  isEditMode = false;
  userId: string | null = null;
  loading = false;

  private fb = inject(FormBuilder);
  private userService = inject(UserService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  constructor() {
    this.userForm = this.fb.group({
      Email: ['', [Validators.required, Validators.email]],
      Password: [''],
      FullName: ['', Validators.required],
      Role: ['', Validators.required],
      IsBlocked: [false],
    });
  }

  ngOnInit(): void {
    this.userId = this.route.snapshot.paramMap.get('id');
    if (this.userId) {
      this.isEditMode = true;
      this.userForm.removeControl('Password');
      this.userForm.removeControl('IsBlocked');
      this.loadUser(this.userId);
    } else {
      this.userForm.get('Password')?.setValidators([Validators.required]);
    }
  }

  loadUser(id: string): void {
    this.loading = true;
    this.userService.getUserById(id).subscribe({
      next: (response) => {
        if (response.Success) {
          this.userForm.patchValue(response.Data);
        }
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      },
    });
  }

  onSubmit(): void {
    if (this.userForm.valid) {
      this.loading = true;
      const userData = this.userForm.value;

      if (this.isEditMode && this.userId) {
        this.userService.updateUser(this.userId, userData).subscribe({
          next: (response) => {
            if (response.Success) {
              this.router.navigate(['/admin/users']);
            }
            this.loading = false;
          },
          error: (err) => {
            console.error(err);
            this.loading = false;
          },
        });
      } else {
        this.userService.createUser(userData).subscribe({
          next: (response) => {
            if (response.Success) {
              this.router.navigate(['/admin/users']);
            }
            this.loading = false;
          },
          error: (err) => {
            console.error(err);
            this.loading = false;
          },
        });
      }
    }
  }
}
