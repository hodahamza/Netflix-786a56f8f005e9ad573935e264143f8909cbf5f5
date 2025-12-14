import { inject, Injectable } from "@angular/core";
import { environment } from "../../../../../../../environments/enviroment";
import { HttpClient } from "@angular/common/http";

export interface VedioHistoryResponse {
  Success: boolean;
  Message: string;
  Data: number;
  Errors: string[];
}
export interface IVedioHistoryPost {
  success: boolean;
  message: string;
  data: boolean;
  errors: any | null;
}

@Injectable({ providedIn: 'root' })

export class mediaPlayService{

   private BASE_URL = environment.apiUrl;
    private httpClient = inject(HttpClient)



   saveVedioHistory(ContentId:string ,ProfileId:string,Progress:string){
    const historyObj = {
        ContentId,
        ProfileId,
        Progress
    }
    console.log("frooooooooom save hitory" , historyObj);
    
    return this.httpClient.post<IVedioHistoryPost>(`${this.BASE_URL}UserHistory/me/history` , historyObj);

   }

   getSavedVedioHistory(ContentId:string ,ProfileId:string){
    return this.httpClient.get<VedioHistoryResponse>(`${this.BASE_URL}UserHistory/me/history/progress?ContentId=${ContentId}&ProfileId=${ProfileId}`)
   }

   pad(num: number): string {
  return num.toString().padStart(2, '0');
}

convertSecondsToTimeSpan(seconds: number): string {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  const fraction = seconds % 1;

  const fractionStr = fraction > 0 
    ? fraction.toFixed(6).substring(2)
    : "000000";

  return `${this.pad(hrs)}:${this.pad(mins)}:${this.pad(secs)}.${fractionStr}`;
}

// timeSpanToSeconds(timeSpan: string): number {
//   const [hours, minutes, secondsPart] = timeSpan.split(":");
//   return (parseInt(hours) * 3600) + (parseInt(minutes) * 60) + parseFloat(secondsPart);
// }

}
