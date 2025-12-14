export interface IWatchlistResponse {
  Success: boolean;
  Message: string;
  Data: IWatchlistData;
  Errors: string[];
}

export interface IWatchlistData {
  ContentType: number;     
  ContentId: string;        
  ProfileId: string;         
}