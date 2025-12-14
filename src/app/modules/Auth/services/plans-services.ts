import { inject, Injectable } from '@angular/core';
import { StorageService } from '../../shared/services/storageService/storage-service';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/enviroment';

export interface SubscriptionMeResponse {
  Success: boolean;
  Message: string;
  Data: SubscriptionData | null;
  Errors: string[];
}

export interface SubscriptionData {
  Id: string;
  CurrentState: number;
  UserId: string;
  SubscriptionPlanId: string;
  SubscriptionPlan: SubscriptionPlan;
  StartDate: string; // ISO date string
  EndDate: string; // ISO date string
  IsActive: boolean;
  PaymentStatus: string;
  Name: string;
  AccessToken: string;
  RefreshToken: string;
}

export interface SubscriptionPlan {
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

@Injectable({
  providedIn: 'root',
})
export class PlansServices {
  private storageService = inject(StorageService);
  private BASE_URL = environment.apiUrl;
  private httpClient = inject(HttpClient);

  getPlans() {
    return this.httpClient.get(`${this.BASE_URL}/plans`);
  }
  subscripePlan(planData: { Token: string; SubscriptionPlanId: string }) {
    return this.httpClient.post(`${this.BASE_URL}Subscription/subscribe`, planData);
  }

  getUserPlanDetails() {
    return this.httpClient.get<SubscriptionMeResponse>(`${this.BASE_URL}Subscription/me`);
  }
}
