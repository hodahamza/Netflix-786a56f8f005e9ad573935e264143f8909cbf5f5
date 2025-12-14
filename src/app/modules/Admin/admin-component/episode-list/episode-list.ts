import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Episode, CreateEpisodeRequest } from '../../Interfaces/admin.modal';
import { EpisodeService } from '../../Services/episode.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-episode-list',
  imports: [CommonModule, FormsModule],
  templateUrl: './episode-list.html',
  styleUrl: './episode-list.css',
})
export class EpisodeList {
  goBack() {
    this.router.navigate(['/admin/tv-shows', this.tvShowId, 'seasons']);
  }
  tvShowId: string | null = null;
  seasonId: string | null = null;
  episodes: Episode[] = [];
  loading = false;
  error: string | null = null;
  showAddEpisodeModal: boolean = false;

  newTitle = '';
  newNumber = 0;
  newDuration = 0;
  newVideoUrl = '';
  // edit state
  editEpisodeId: string | null = null;
  editTitle = '';
  editNumber = 1;
  editDuration = 0;
  editVideoUrl = '';

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private episodeService = inject(EpisodeService);

  ngOnInit(): void {
    this.tvShowId = this.route.snapshot.paramMap.get('id');
    this.seasonId = this.route.snapshot.paramMap.get('seasonId');
    if (this.tvShowId && this.seasonId) this.loadEpisodes();
  }

  loadEpisodes(): void {
    this.loading = true;
    this.error = null;
    this.episodeService.getEpisodesBySeason(this.seasonId as string).subscribe({
      next: (res) => {
        if (res.Success) {
          this.episodes = res.Data;
          this.newNumber = this.episodes.length + 1;
        } else this.error = res.Message;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.error = 'Failed to load episodes';
        this.loading = false;
      },
    });
  }

  addEpisode(): void {
    if (!this.tvShowId || !this.seasonId) return;
    if (!this.newTitle.trim()) {
      this.error = 'Title is required';
      return;
    }
    const req: CreateEpisodeRequest = {
      Title: this.newTitle.trim(),
      EpisodeNumber: Number(this.newNumber),
      Duration: Number(this.newDuration),
      VideoUrl: this.newVideoUrl.trim(),
    };

    this.episodeService.createEpisode(this.seasonId, req).subscribe({
      next: (res) => {
        if (res.Success) {
          this.episodes.push(res.Data);
          this.newTitle = '';
          this.newNumber = this.episodes.length + 1;
          this.newDuration = 0;
          this.newVideoUrl = '';
          Swal.fire({
            icon: 'success',
            title: 'Success',
            text: ' Episode has been added',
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
            text: res.Message || 'Failed to create episode',
          });
      },
      error: (err) => {
        console.error(err);
        Swal.fire({ icon: 'error', title: 'Error', text: 'Failed to add episode' });
      },
    });
  }

  // Test-friendly helper — create episode data programmatically without UI modal
  addEpisodeFromData(data: {
    title: string;
    number?: number;
    duration?: number;
    videoUrl?: string;
  }): void {
    if (!this.tvShowId || !this.seasonId) return;
    if (!data.title || !data.title.trim()) {
      this.error = 'Title is required';
      return;
    }
    const req: CreateEpisodeRequest = {
      Title: data.title.trim(),
      EpisodeNumber: Number(data.number || 1),
      Duration: Number(data.duration || 0),
      VideoUrl: (data.videoUrl || '').trim(),
    };

    this.episodeService.createEpisode(this.seasonId, req).subscribe({
      next: (res) => {
        if (res.Success) {
          this.episodes.push(res.Data);
        } else
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: res.Message || 'Failed to create episode',
          });
      },
      error: (err) => {
        console.error(err);
        Swal.fire({ icon: 'error', title: 'Error', text: 'Failed to create episode' });
      },
    });
  }

  startEdit(e: Episode): void {
    this.editEpisodeId = e.Id;
    this.editTitle = e.Title;
    this.editNumber = e.EpisodeNumber;
    this.editDuration = e.DurationMinutes;
    this.editVideoUrl = e.VideoUrl;
  }

  cancelEdit(): void {
    this.editEpisodeId = null;
    this.editTitle = '';
    this.editNumber = 1;
    this.editDuration = 0;
    this.editVideoUrl = '';
  }

  saveEdit(episodeId: string): void {
    if (!this.tvShowId || !this.seasonId) return;
    const req: CreateEpisodeRequest = {
      Title: this.editTitle.trim(),
      EpisodeNumber: Number(this.editNumber),
      Duration: Number(this.editDuration),
      VideoUrl: this.editVideoUrl.trim(),
    };
    this.episodeService.updateEpisode(this.tvShowId, this.seasonId, episodeId, req).subscribe({
      next: (res) => {
        if (res.Success) {
          const idx = this.episodes.findIndex((x) => x.Id === episodeId);
          if (idx >= 0) this.episodes[idx] = res.Data;
          this.cancelEdit();
        } else
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: res.Message || 'Failed to update episode',
          });
      },
      error: (err) => {
        console.error(err);
        Swal.fire({ icon: 'error', title: 'Error', text: 'Failed to update episode' });
      },
    });
  }

  deleteEpisode(episodeId: string): void {
    if (!this.tvShowId || !this.seasonId) return;
    // user confirmation modal – tests should call deleteEpisodeConfirmed directly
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
      if (result.isConfirmed) this.deleteEpisodeConfirmed(episodeId);
    });
  }

  // Performs the remote delete — callable by tests
  deleteEpisodeConfirmed(episodeId: string): void {
    if (!this.tvShowId || !this.seasonId) return;
    this.episodeService.deleteEpisode(this.tvShowId, this.seasonId, episodeId).subscribe({
      next: (res) => {
        if (res.Success) {
          this.episodes = this.episodes.filter((x) => x.Id !== episodeId);
          this.newNumber = this.episodes.length + 1;
          Swal.fire({
            title: 'Deleted!',
            text: 'Episode was deleted',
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
            text: res.Message || 'Failed to delete episode',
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
          text: 'Failed to delete episode',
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
}
