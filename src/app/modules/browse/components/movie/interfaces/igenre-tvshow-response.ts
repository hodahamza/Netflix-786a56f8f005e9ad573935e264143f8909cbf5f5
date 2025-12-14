
import { ITvshow } from "./itvshow-response";

export interface IGenreTvResponse {
  Success: boolean;
  Message: string;
  Data: IGenreTvData;
  Errors: string[];
}


export interface IGenreTvData {
  GenreId: string;
  GenreName: string;
  MediaData: ITvshow[];   
  TotalCount: number;
  Page: number;
  PageSize: number;
  HasMore: boolean;
}