// Common Response Interface
export interface ApiResponse<T> {
  Success: boolean;
  Message: string;
  Data: T;
  Errors: string[];
}

// Genre Interface
export interface Genre {
  Name: string;
  Id?: string;
}

export interface CreateGenreRequest {
  Name: string;
}

// Cast Interfaces
export interface Cast {
  Name: string;
  PhotoUrl?: string;
  Id?: string;
}

export interface CreateCastRequest {
  Name: string;
  PhotoUrl?: string;
}

// Episode Interface
export interface Episode {
  Id: string;
  CurrentState: number;
  Title: string;
  EpisodeNumber: number;
  DurationMinutes: number;
  VideoUrl: string;
  TrailerUrl?: string;
  SeasonId: string;
}

export interface CreateEpisodeRequest {
  Title: string;
  EpisodeNumber: number;
  Duration: number;
  VideoUrl: string;
}

// Season Interface
export interface Season {
  Id: string;
  SeasonNumber: number;
  TvShowId: string;
  Episodes: Episode[];
}

export interface CreateSeasonRequest {
  SeasonNumber: number;
}

// Movie Interfaces
export interface Movie {
  Id: string;
  CurrentState: number;
  Title: string;
  Description: string;
  ReleaseYear: number;
  DurationMinutes: number;
  AgeRating: number;
  PosterUrl: string;
  TmdbId: number;
  VideoUrl: string;
  TrailerUrl: string;
  IsFeatured: boolean;
  Type: number;
  Language: string;
  AudioType: string;

  // Updated to match API
  GenresNames: GenreName[];
  Castings: Casting[];
}

export interface GenreName {
  Id: string;
  CurrentState: number;
  Name: string;
}

export interface Casting {
  Id: string;
  CurrentState: number;
  Name: string;
  CharacterName: string;
}

export interface CreateMovieRequest {
  Title: string;
  Description: string;
  ReleaseYear: number;
  DurationMinutes: number;
  AgeRating: number;
  PosterUrl: string;
  VideoUrl: string;
  TrailerUrl: string;
  IsFeatured: boolean;
  Type: number;
  Language: string;
  AudioType: string;
  GenreIds: string[];
  CastIds: string[];
}
export interface UpdateMovieRequest extends CreateMovieRequest {}

// TV Show Interfaces
export interface TvShow {
  Id: string;
  CurrentState: number;
  CreatedDate: string;

  Name: string;
  Title: string;
  Description: string;

  ReleaseYear: number;
  DurationMinutes: number;
  AgeRating: number;

  Language: string;
  AudioType: string;

  PosterUrl: string;
  TrailerUrl: string;

  IsFeatured: boolean;
  Type: number;

  GenresNames: {
    Id: string;
    CurrentState: number;
    CreatedDate: string;
    Name: string;
  }[];
  Cast: Cast[];
}

export interface CreateTvShowRequest {
  Name: string;
  Title: string;
  Description: string;
  ReleaseYear: number;
  DurationMinutes: number;
  AgeRating: number;
  Language: string;
  AudioType: string;
  PosterUrl: string;
  TrailerUrl: string;
  IsFeatured: boolean;
  Type: number;
  GenreIds: string[];
  CastIds: string[];
}

export interface UpdateTvShowRequest extends CreateTvShowRequest {}

// User Interfaces
export interface User {
  Id: string;
  Email: string;
  IsBlocked?: boolean;
}

export interface UserDetails extends User {
  FullName?: string;
  Role?: string;
}

export interface CreateUserRequest {
  Email: string;
  Password: string;
  FullName: string;
  Role: string;
  IsBlocked: boolean;
}

export interface UpdateUserRequest {
  Email: string;
  FullName: string;
  Role: string;
}

export interface BlockUserRequest {
  Blocked: boolean;
  Reason: string;
}
