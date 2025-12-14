import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { Iplanresponse, Iuserplanresponse } from '../interfaces/iplan';
import { ConfirmEmailRequest, ConfirmEmailResponse } from '../interfaces/iConfirmmail';
import { Imail } from '../interfaces/imail';

import { StorageService } from '../../shared/services/storageService/storage-service';
import { jwtDecode } from 'jwt-decode';
import { LoginResponse } from '../interfaces/ilogin';
import { Observable } from 'rxjs';
export interface JwtPayload {
  sub: string; // User ID
  email: string;
  AccountStatus: string;
  UserState: string;
  'http://schemas.microsoft.com/ws/2008/06/identity/claims/role': string; // Role
  exp: number; // Expiration timestamp
}
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private storageService = inject(StorageService);
  private BASE_URL = 'https://localhost:7263';
  private _userEmail = signal<string>(`${this.storageService.email}`);
  private _userToken = signal<string>(`${this.storageService.accessToken}`);
  private _RefToken = signal<string>(`${this.storageService.refreshToken}`);
  private User = signal<JwtPayload | null>(null);
  userEmail = this._userEmail.asReadonly();
  userToken = this._userToken.asReadonly();
  refToken = this._RefToken.asReadonly();

  private httpClient = inject(HttpClient);

  constructor() {
    this.computeUserData();
  }

  SetUserEmail(email: string) {
    this._userEmail.set(email);
  }
  SetUserToken(token: string) {
    this._userToken.set(token);
  }
  setUserRefToken(refToken: string) {
    this._RefToken.set(refToken);
  }

  sendEmail(email: string) {
    return this.httpClient.post<Imail>(`${this.BASE_URL}/api/Auth/send-magic-link`, { email });
  }

  checkIfExistEmail(email: string) {
    return this.httpClient.post(`${this.BASE_URL}/api/Auth/check-email`, { email });
  }
  confrmMail(credentials: ConfirmEmailRequest) {
    return this.httpClient.post<ConfirmEmailResponse>(
      `${this.BASE_URL}/api/Auth/confirm-signup`,
      credentials
    );
  }

  registerWithEmailAndPass(regsData: { email: string; password: string }) {
    console.log('from auth service ', regsData);

    return this.httpClient.post<ConfirmEmailResponse>(
      `${this.BASE_URL}/api/Auth/register`,
      regsData
    );
  }
  // * plans Endpoint
  getAllPlans() {
    return this.httpClient.get<Iplanresponse>(`${this.BASE_URL}/api/Subscription/plans`);
  }
  getUserPlan() {
    return this.httpClient.get<Iuserplanresponse>(`${this.BASE_URL}/api/Subscription/me`);
  }
  subscripePlan(planData: { Id: string; Name: string }) {
    return this.httpClient.post(`${this.BASE_URL}/api/Subscription/subscribe`, planData);
  }

  // * login EndPoints
  loginWithEmailAndPassword(loginData: { email: string; password: string }): Observable<any> {
    console.log('from auth service', loginData);

    return this.httpClient.post(`${this.BASE_URL}/api/Auth/login`, loginData);
  }
  requestOtp(email: string) {
    return this.httpClient.post(`${this.BASE_URL}/api/Auth/request-otp`, { email });
  }

  loginWithOtp(logindata: { Email: string; Code: string }): Observable<any> {
    return this.httpClient.post(`${this.BASE_URL}/api/Auth/login-otp`, logindata);
  }
  logout() {
    this.storageService.clearStorage();
    this._userEmail.set('');
    this._userToken.set('');
    this._RefToken.set('');
  }

  //* forget password
    forgetPassword(email:string){
    return this.httpClient.post(`${this.BASE_URL}/api/Auth/forgot-password`,{
      Email:email
    })
  }
  //* reset password
  resetPassword(email:string , password:string , token:string){
    const restObj ={
      Email:email,
      Token:token,
      NewPassword:password
    }
    return this.httpClient.post(`${this.BASE_URL}/api/Auth/reset-password`,restObj)
  }

  //compute data from token
  computeUserData(token: any = this._userToken()) {
    try {
      const decoded = jwtDecode<JwtPayload>(token);
      this.User.set(decoded);
      console.log(this.User());
    } catch (err) {
      console.error('Invalid JWT token', err);
      this.User.set(null);
    }
  }

  get isAdmin() {
    return (
      this.User()?.['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] === 'Admin'
    );
  }

  get currentUser() {
    return this.User();
  }



}
