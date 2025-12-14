import { IMediaData } from "./imovie-response";

export interface ITvshowResponse {
  Success: boolean;
  Message: string;
  Data: ITvshow;
  Errors: string[];
}
export interface ITvshow extends IMediaData {
  
  IsEnded?: boolean;
  Seasons?: ISeason[];
}
// export interface Seasons extends ISeason{

// }

export interface ISeason {
  SeasonNumber: number;
  Episodes: IEpisode[];
}

export interface IEpisode {
  Id: string;
  CurrentState: number;
  Title: string;
  EpisodeNumber: number;
  SeasonNumber:number
  Duration: number;
  VideoUrl: string;
  SeasonId: string;
  // TrailerUrl:string

}
