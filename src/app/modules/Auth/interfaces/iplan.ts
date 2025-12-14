export interface Iplanresponse {
  Success: boolean;
  Message: string;
  Data: IPlansData[];
  Errors: string[];
}

export interface IPlansData {
  Id: string;
  CurrentState: number;
  Name: string;
  PricePerMonth: number;
  VideoAndSoundQuality: string;
  Resolution: string;
  SupportedDevices: string;
  MaxSimultaneousDevices: number;
  MaxDownloadDevices: number;
  SpatialAudio: string;
}

export interface Iuserplanresponse {
  Success: boolean;
  Message: string;
  Data: UserSubscription;
  Errors: string[];
}
export interface UserSubscription {
  Id: string;
  CurrentState: number;
  CreatedDate: string;
  UserId: string;
  SubscriptionPlanId: string;
  SubscriptionPlan: IPlansData;
}
