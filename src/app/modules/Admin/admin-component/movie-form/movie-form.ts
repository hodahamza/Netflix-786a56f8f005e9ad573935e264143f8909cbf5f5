import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MovieService } from '../../Services/movie.service';
import { GenreService } from '../../Services/genre.service';
import { CastService } from '../../Services/cast.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-movie-form',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './movie-form.html',
  styleUrl: './movie-form.css',
})
export class MovieForm implements OnInit {
  movieForm!: FormGroup;
  isEditMode = false;
  movieId: string | null = null;
  loading = false;

  private fb = inject(FormBuilder);
  private movieService = inject(MovieService);
  private genreService = inject(GenreService);
  private castService = inject(CastService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  // UI state
  availableGenres: any[] = [];
  availableCast: any[] = [];
  selectedGenres: any[] = [];
  selectedCast: any[] = [];
  selectionError = '';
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

  ngOnInit(): void {
    this.initForm();
    this.loadGenres();
    this.loadCast();

    this.movieId = this.route.snapshot.paramMap.get('id');
    if (this.movieId) {
      this.isEditMode = true;
      this.loadMovie(this.movieId);
    }
  }

  private initForm(): void {
    this.movieForm = this.fb.group({
      Title: ['', Validators.required],
      Description: ['', Validators.required],
      ReleaseYear: [2024, Validators.required],
      DurationMinutes: [0, Validators.required],
      AgeRating: [0],
      PosterUrl: [''],
      VideoUrl: [''],
      TrailerUrl: [''],
      IsFeatured: [false],
      Type: [0],
      Language: [''],
      AudioType: [''],
      GenreIds: [[]],
      CastIds: [[]],
    });
  }

  // =======================
  //       LOAD DATA
  // =======================
  loadGenres(): void {
    this.genreService.getAllGenres().subscribe({
      next: (response) => {
        if (response.Success) {
          this.availableGenres = response.Data || [];
        }
      },
      error: (err) => console.error('Failed to load genres', err),
    });
  }

  loadCast(): void {
    this.castService.getAllCast().subscribe({
      next: (response) => {
        if (response.Success) {
          this.availableCast = response.Data || [];
        }
      },
      error: (err) => console.error('Failed to load cast', err),
    });
  }

  // =======================
  //    GENRE MANAGEMENT
  // =======================
  addGenre(genre: any): void {
    if (!genre) return;

    const id = genre.Id || genre.id;

    if (!this.selectedGenres.find((g) => (g.Id || g.id) === id)) {
      this.selectedGenres.push({ ...genre, Id: id });
      this.updateGenreIds();
    }
  }

  addGenreById(id: string): void {
    if (!id) return;
    const genre = this.availableGenres.find((g) => g.Id === id || g.id === id);
    if (genre) this.addGenre(genre);
  }

  removeGenre(id: string): void {
    this.selectedGenres = this.selectedGenres.filter((g) => (g.Id || g.id) !== id);
    this.updateGenreIds();
  }

  private updateGenreIds(): void {
    const ids = this.selectedGenres.map((g) => g.Id || g.id);

    this.movieForm.patchValue({
      GenreIds: ids,
    });
  }

  // =======================
  //     CAST MANAGEMENT
  // =======================
  addCastMember(cast: any): void {
    if (!cast) return;

    const id = cast.Id || cast.id;

    if (!this.selectedCast.find((c) => (c.Id || c.id) === id)) {
      this.selectedCast.push({ ...cast, Id: id });
      this.updateCast();
    }
  }

  addCastMemberById(id: string): void {
    if (!id) return;
    const castMember = this.availableCast.find((c) => c.Id === id || c.id === id);
    if (castMember) this.addCastMember(castMember);
  }

  removeCastMember(id: string): void {
    this.selectedCast = this.selectedCast.filter((c) => (c.Id || c.id) !== id);
    this.updateCast();
  }

  private updateCast(): void {
    const castIds = this.selectedCast.map((c) => c.Id);
    this.movieForm.patchValue({ CastIds: castIds });
  }

  // =======================
  //      LOAD MOVIE
  // =======================
  loadMovie(id: string): void {
    this.loading = true;
    this.movieService.getMovieById(id).subscribe({
      next: (response) => {
        if (response.Success && response.Data) {
          const movie = response.Data;
          console.log(movie);
          // patch simple fields
          this.movieForm.patchValue(movie);

          // Genres
          if (movie.GenresNames) {
            this.selectedGenres = movie.GenresNames.map((g: any) => ({
              Id: g.Id,
              Name: g.Name,
            }));
            this.updateGenreIds();
          }

          // Cast
          if (movie.Castings && Array.isArray(movie.Castings)) {
            this.selectedCast = movie.Castings.map((c: any) => {
              const castId = typeof c === 'string' ? c : c.Id;

              // find full actor object from availableCast
              return this.availableCast.find((ac) => ac.Id === castId || ac.id === castId);
            }).filter(Boolean); // remove nulls if a cast member was not found

            this.updateCast();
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

  // =======================
  //      SUBMIT FORM
  // =======================
  onSubmit(): void {
    if (this.selectedGenres.length === 0 && this.selectedCast.length === 0) {
      this.selectionError = 'Please add at least one Genre or one Cast member.';
      return;
    }

    if (!this.movieForm.valid) return;

    this.selectionError = '';
    this.loading = true;

    const movieData = this.movieForm.value;
    console.log(movieData);

    if (this.isEditMode && this.movieId) {
      this.movieService.updateMovie(this.movieId, movieData).subscribe({
        next: (response) => {
          if (response.Success) this.router.navigate(['/admin/movies']);
          this.loading = false;
        },
        error: () => (this.loading = false),
      });
    } else {
      this.movieService.createMovie(movieData).subscribe({
        next: (response) => {
          if (response.Success) this.router.navigate(['/admin/movies']);
          this.loading = false;
        },
        error: () => (this.loading = false),
      });
    }
  }
}
