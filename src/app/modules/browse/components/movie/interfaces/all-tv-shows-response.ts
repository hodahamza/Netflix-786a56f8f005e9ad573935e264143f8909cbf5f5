
import { ITvshow} from "./itvshow-response";

export interface AllTvShowsResponse {
      Success: boolean;
  Message: string;
  Data: ITvshow[];
  Errors?: string[];
}

