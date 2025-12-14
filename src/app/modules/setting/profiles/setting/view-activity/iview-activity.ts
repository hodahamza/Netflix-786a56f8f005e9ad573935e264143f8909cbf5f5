export interface IViewActivityResponse {
     Success: boolean;
  Message: string;
  Data: HistoryItem[];
  Errors: string[];
}

export interface HistoryItem {
  Id: string;
  CurrentState: number;
  CreatedDate: string;
  ProfileId: string;
  ContentId: string;
  ContentType: number;
  Title: string;
  Position: TimeSpan;
  Duration: TimeSpan;
  SeasonNumber: number;
  EpisodeNumber: number;
  ThumbnailUrl: string;
  LastWatchedAt: string;
  ProgressPercent: number;
}

export interface TimeSpan {
  Ticks: number;
  Days: number;
  Hours: number;
  Milliseconds: number;
  Microseconds: number;
  Nanoseconds: number;
  Minutes: number;
  Seconds: number;
  TotalDays: number;
  TotalHours: number;
  TotalMilliseconds: number;
  TotalMicroseconds: number;
  TotalNanoseconds: number;
  TotalMinutes: number;
  TotalSeconds: number;
}
