import { IGenre } from "./imovie-response";

export interface IGenreResponse  {
  Success: boolean;
  Message: string;
  Data: IGenre[];
  Errors: string[] | null;
}

