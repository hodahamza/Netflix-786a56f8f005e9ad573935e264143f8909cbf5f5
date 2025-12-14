import {  IMovie } from "./imovie-response";
import { ITvshow } from "./itvshow-response";

export interface IAllMediaResponse {
  Success: boolean;
  Message: string;
  Data: IHomeData;
  Errors: string[];
}

export interface IHomeData {
  Movies: IMovie[];
  TvShows: ITvshow[];
}