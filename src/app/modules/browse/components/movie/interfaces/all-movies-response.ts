import {  IMovie } from "./imovie-response";

export interface AllMoviesResponse {
     Success: boolean;
      Message: string;
      Data: IMovie[];
      Errors: string[];
}
