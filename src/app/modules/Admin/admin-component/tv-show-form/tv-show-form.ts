import { Component, ElementRef, inject, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TVShowService } from '../../Services/tvshow.service';
import { GenreService } from '../../Services/genre.service';
import { CastService } from '../../Services/cast.service';
import { CommonModule } from '@angular/common';
import { Cast, CreateTvShowRequest, Genre } from '../../Interfaces/admin.modal';

@Component({
  selector: 'app-tv-show-form',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './tv-show-form.html',
  styleUrl: './tv-show-form.css',
})
export class TvShowForm {
  tvShowForm!: FormGroup;
  isEditMode = false;
  tvShowId: string | null = null;
  loading = false;
  ageRating = [
    { label: 'All', value: 0 },
    { label: 'Family', value: 1 },
    { label: '+13', value: 2 },
    { label: '+18', value: 3 },
    { label: 'Adults', value: 4 },
    { label: 'Kids', value: 5 },
  ];
  languages = ['en', 'fr', 'zh', 'tr', 'th', 'fi', 'es', 'ja', 'cn', 'ko'];
  Audios = [
    'Original Audio', // الصوت الأصلي
    'Dubbed', // دبلجة
    'Multi Audio', // يحتوي اكتر من لغة صوت
    'Commentary', // تعليق صوتي (زي Commentary Mode)
    'Described Audio', // Audio Description لذوي الاحتياجات
    'Stereo',
    'Mono',
    'Dolby Digital',
    'Dolby Digital Plus',
    'Dolby Atmos',
    'DTS',
    'DTS-HD',
    'AAC',
    'Lossless Audio',
    'Surround 5.1',
    'Surround 7.1',
    'Spatial Audio',
  ];

  private fb = inject(FormBuilder);
  private tvShowService = inject(TVShowService);
  private genreService = inject(GenreService);
  private castService = inject(CastService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  @ViewChild('genreSelect') genreSelect!: ElementRef;

  constructor() {
    this.tvShowForm = this.fb.group({
      Title: ['', Validators.required],
      Description: ['', Validators.required],

      ReleaseYear: [null, Validators.required],
      AgeRating: [null, Validators.required],
      Language: ['', Validators.required],
      AudioType: ['', Validators.required],

      PosterUrl: [''],
      TrailerUrl: [''],

      IsFeatured: [false],
      Type: [1],

      GenreIds: [],
      CastIds: [],
    });
  }

  ngOnInit(): void {
    this.loadGenres();
    this.loadCast();
    this.tvShowId = this.route.snapshot.paramMap.get('id');
    if (this.tvShowId) {
      this.isEditMode = true;
      this.loadTvShow(this.tvShowId);
    }
  }

  availableGenres: Genre[] = [];
  availableCast: Cast[] = [];
  selectedGenres: Genre[] = [];
  selectedCast: Cast[] = [];
  selectionError = '';
  selectedgenreId = '';

  loadGenres(): void {
    this.genreService.getAllGenres().subscribe({
      next: (res) => {
        if (res.Success) this.availableGenres = res.Data;
      },
      error: (err) => console.error(err),
    });
  }

  loadCast(): void {
    this.castService.getAllCast().subscribe({
      next: (res) => {
        if (res.Success) this.availableCast = res.Data;
      },
      error: (err) => console.error(err),
    });
  }

  addGenreById(id: any): void {
    if (!id) return;
    const genre = this.availableGenres.find((g) => g.Id === id);
    if (!genre) return;

    if (!this.selectedGenres.find((x) => x.Id === id)) this.selectedGenres.push(genre);
    // sync as an array and keep a simple comma field for backward compatibility
    let ids = this.selectedGenres.map((g) => g.Id);

    this.tvShowForm.patchValue({
      GenreIds: this.selectedGenres.map((g) => g.Id),
    });
  }

  addCastById(id: string): void {
    if (!id) return;
    const c = this.availableCast.find((x) => x.Id === id);
    if (!c) return;
    if (!this.selectedCast.find((x) => x.Id === id)) this.selectedCast.push(c);
    this.tvShowForm.patchValue({ CastIds: this.selectedCast.map((c) => c.Id) });
  }

  removeGenre(id: any): void {
    this.selectedGenres = this.selectedGenres.filter((g) => g.Id !== id);
    this.tvShowForm.patchValue({
      GenreIds: this.selectedGenres.map((g) => g.Id),
    });
  }

  removeCast(id: any): void {
    this.selectedCast = this.selectedCast.filter((c) => c.Id !== id);
    this.tvShowForm.patchValue({ Cast: this.selectedCast.map((c) => c.Name) });
  }

  loadTvShow(id: string): void {
    this.loading = true;
    this.tvShowService.getTvShowById(id).subscribe({
      next: (response) => {
        if (response.Success) {
          this.tvShowForm.patchValue(response.Data);

          // initialize selected genres/cast if present (use any to avoid strict typing mismatch)
          const data: any = response.Data;
          if (data?.GenresNames) {
            this.selectedGenres = data.GenresNames.map((g: Genre) => ({
              ...g,
              Id: g.Id,
              Name: g.Name,
            }));

            // sync to form
            this.tvShowForm.patchValue({
              GenreIds: this.selectedGenres.map((g: Genre) => g.Id),
            });
          }
          // Cast
          if (data.Cast) {
            this.selectedCast = data.Cast.map((c: Cast) => {
              const castId = typeof c === 'string' ? c : c.Id;

              // find full actor object from availableCast
              return this.availableCast.find((ac) => ac.Id === castId);
            }).filter(Boolean); // remove nulls if a cast member was not found
            this.tvShowForm.patchValue({ CastIds: this.selectedCast.map((c: Cast) => c.Id) });
          } else {
            this.selectedCast = [];
          }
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
    console.log(this.tvShowForm.value);

    // require at least one selection
    if (this.selectedGenres.length === 0 || this.selectedCast.length === 0) {
      this.selectionError =
        'Please add at least one Genre or Cast member from the dropdown before saving.';
      return;
    }

    if (this.tvShowForm.valid) {
      this.selectionError = '';
      this.loading = true;
      const tvShowData: CreateTvShowRequest = this.tvShowForm.value;

      if (this.isEditMode && this.tvShowId) {
        this.tvShowService.updateTvShow(this.tvShowId, tvShowData).subscribe({
          next: (response) => {
            if (response.Success) {
              this.router.navigate(['/admin/tv-shows']);
            }
            this.loading = false;
          },
          error: (err) => {
            console.error(err);
            this.loading = false;
          },
        });
      } else {
        this.tvShowService.createTvShow(tvShowData).subscribe({
          next: (response) => {
            if (response.Success) {
              this.router.navigate(['/admin/tv-shows']);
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

  changeSelected(event: any) {}
}
