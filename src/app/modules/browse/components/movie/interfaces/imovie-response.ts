export interface IMovieResponse {
  Success: boolean;
  Message: string;
  Data: IMovie;
  Errors: string[];
}
export interface IMovie extends IMediaData{
 VideoUrl: string;
 
}
export interface IMediaData {

    Name: string;
  Title: string;
  Description: string;
  ReleaseYear: number | null;        
  DurationMinutes: number | null;    
  TmdbId?: number;                   
  AgeRating: number;
  Language: string;
  AudioType: string;
  PosterUrl: string;
  TrailerUrl: string;
  IsFeatured: boolean;
  Type: number;
  GenresNames: IGenre[];
  GenreIds?: string[];               
  Castings?: ICast[];                
  StreamingUrl?: string;             
  Id: string;
  CurrentState: number;
}


export interface IGenre {
  Name: string;
  Id:string;
  CurrentState:number
}
export interface ICast{
  Name:string;
  CharacterName:string;
  Id:string;
  CurrentState:number;
}

