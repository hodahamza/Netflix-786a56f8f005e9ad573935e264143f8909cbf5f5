import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import { ActivatedRoute, Router } from '@angular/router';
import { Season, CreateSeasonRequest } from '../../Interfaces/admin.modal';
import { SeasonService } from '../../Services/season.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-season-list',
  imports: [CommonModule, FormsModule],
  templateUrl: './season-list.html',
  styleUrl: './season-list.css',
})
export class SeasonList {
  tvShowId: string | null = null;
  seasons: Season[] = [];
  loading = false;
  error: string | null = null;
  newSeasonNumber = 1;
  editModeSeasonId: string | null = null;
  editSeasonNumber = 1;

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private seasonService = inject(SeasonService);

  ngOnInit(): void {
    this.tvShowId = this.route.snapshot.paramMap.get('id');
    if (this.tvShowId) this.loadSeasons();
  }

  loadSeasons(): void {
    this.loading = true;
    this.seasonService.getSeasonsByTvShow(this.tvShowId as string).subscribe({
      next: (res) => {
        if (res.Success) this.seasons = res.Data;
        else this.error = res.Message;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.error = 'Failed to load seasons';
        this.loading = false;
      },
    });
  }

  addSeason(): void {
    if (!this.tvShowId) return;
    if (Number(this.newSeasonNumber) <= 0) {
      this.error = 'Season number must be greater than 0';
      return;
    }
    const req: CreateSeasonRequest = { SeasonNumber: this.seasons.length + 1 };
    this.seasonService.createSeason(this.tvShowId, req).subscribe({
      next: (res) => {
        if (res.Success) {
          this.seasons.push(res.Data);
        } else
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: res.Message || 'Failed to create season',
          });
      },
      error: (err) => {
        console.error(err);
        Swal.fire({ icon: 'error', title: 'Error', text: 'Failed to add season' });
      },
    });
  }

  // test-friendly helper: create a season directly without launching a modal
  addSeasonFromNumber(seasonNumber: number): void {
    if (!this.tvShowId) return;
    if (Number(seasonNumber) <= 0) {
      this.error = 'Season number must be greater than 0';
      return;
    }
    const req: CreateSeasonRequest = { SeasonNumber: Number(seasonNumber) };
    this.seasonService.createSeason(this.tvShowId, req).subscribe({
      next: (res) => {
        if (res.Success) this.seasons.push(res.Data);
        else
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: res.Message || 'Failed to create season',
          });
      },
      error: (err) => {
        console.error(err);
        Swal.fire({ icon: 'error', title: 'Error', text: 'Failed to create season' });
      },
    });
  }

  startEdit(season: Season): void {
    this.editModeSeasonId = season.Id;
    this.editSeasonNumber = season.SeasonNumber;
  }

  cancelEdit(): void {
    this.editModeSeasonId = null;
    this.editSeasonNumber = 1;
  }

  saveEdit(seasonId: string): void {
    if (!this.tvShowId) return;
    const req: CreateSeasonRequest = { SeasonNumber: Number(this.editSeasonNumber) };
    this.seasonService.updateSeason(this.tvShowId, seasonId, req).subscribe({
      next: (res) => {
        if (res.Success) {
          const idx = this.seasons.findIndex((s) => s.Id === seasonId);
          if (idx >= 0) this.seasons[idx].SeasonNumber = req.SeasonNumber;
          this.cancelEdit();
        } else
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: res.Message || 'Failed to update season',
          });
      },
      error: (err) => {
        console.error(err);
        Swal.fire({ icon: 'error', title: 'Error', text: 'Failed to update season' });
      },
    });
  }

  removeSeason(seasonId: string): void {
    if (!this.tvShowId) return;
    // user-facing confirmation modal – tests should invoke deleteSeasonConfirmed directly
    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!',
    }).then((result: any) => {
      if (result.isConfirmed) this.deleteSeasonConfirmed(seasonId);
    });
  }

  // Performs delete – callable directly by tests
  deleteSeasonConfirmed(seasonId: string): void {
    if (!this.tvShowId) return;
    this.seasonService.deleteSeason(seasonId).subscribe({
      next: (res) => {
        if (res.Success) {
          this.seasons = this.seasons.filter((s) => s.Id !== seasonId);
          Swal.fire('Deleted!', 'Season was deleted', 'success');
        } else
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: res.Message || 'Failed to delete season',
          });
      },
      error: (err) => {
        console.error(err);
        Swal.fire({ icon: 'error', title: 'Error', text: 'Failed to delete season' });
      },
    });
  }

  manageEpisodes(season: Season): void {
    if (!this.tvShowId) return;
    this.router.navigate(['/admin/tv-shows', this.tvShowId, 'seasons', season.Id, 'episodes']);
  }
}
