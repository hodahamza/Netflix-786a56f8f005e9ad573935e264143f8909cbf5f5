import { inject, Injectable } from '@angular/core';
import { StorageService } from '../../shared/services/storageService/storage-service';
import { environment } from '../../../../environments/enviroment';
import { HttpClient } from '@angular/common/http';
export interface paymentRequset {
  PlanId: string;
  Amount: number;
  PaymentMethod: string;
}
export interface PaymentInitiateResponse {
  Success: boolean;
  PaymentUrl: string;
  TransactionId: string;
  Message: string;
  ErrorDetails: string | null;
}

@Injectable({
  providedIn: 'root',
})
export class Payment {
  private storageService = inject(StorageService);
  private BASE_URL = environment.apiUrl;
  private httpClient = inject(HttpClient);

  initiatePayment(paymentData: paymentRequset) {
    return this.httpClient.post<PaymentInitiateResponse>(
      `${this.BASE_URL}Payment/start`,
      paymentData
    );
  }
}
