import { IMediaData, IMovie } from "./imovie-response";

export interface IGenreMoviesResponse {
  Success: boolean;
  Message: string;
  Data: IGenreMoviesData;
  Errors: string[];
}


export interface IGenreMoviesData {
  GenreId: string;
  GenreName: string;
  MediaData: IMovie[];   
  TotalCount: number;
  Page: number;
  PageSize: number;
  HasMore: boolean;
}