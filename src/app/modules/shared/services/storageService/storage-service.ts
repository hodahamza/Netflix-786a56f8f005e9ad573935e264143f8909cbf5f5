import { Injectable, Inject } from '@angular/core';
import { PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { LoginResponse } from '../../../Auth/interfaces/ilogin';

export const PROFILE_KEY = 'user_profile_id';

export interface IModalInfo {
  mediaType: number;
  showingModal: boolean;
  mediaId: string;
  genreId: string;
}

@Injectable({
  providedIn: 'root',
})
export class StorageService {
  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  // ============================================================
  // Browser Safety
  // ============================================================
  private isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }

  private safeGet(key: string): string | null {
    return this.isBrowser() ? localStorage.getItem(key) : null;
  }

  private safeSet(key: string, value: string) {
    if (this.isBrowser()) localStorage.setItem(key, value);
  }

  private safeDelete(key: string) {
    if (this.isBrowser()) localStorage.removeItem(key);
  }

  // ============================================================
  // TOKEN STORAGE
  // ============================================================
  saveAccessToken(token: string) {
    this.safeSet('AccessToken', token);
  }

  get accessToken(): string | null {
    return this.safeGet('AccessToken');
  }

  saveRefreshToken(token: string) {
    this.safeSet('RefToken', token);
  }

  get refreshToken(): string | null {
    return this.safeGet('RefToken');
  }
//********************** ( previous route) ******************************* */

  savePrevRoute(key:string , value:string){
    this.safeSet(key , value)
  }
  getPrevRoute(key:string): string | null {
    return this.safeGet(key);
  }
  removePrevRoute(key:string){
    this.safeDelete(key)
  }

  // ============================================================
  // EMAIL
  // ============================================================
  saveEmail(email: string) {
    this.safeSet('Email', email);
  }

  get email(): string {
    return this.safeGet('Email') ?? 'No Email';
  }

  // ============================================================
  // GENERIC STORAGE HELPERS
  // ============================================================
  getData(key: string): string | null {
    return this.safeGet(key);
  }

  setData(key: string, value: string) {
    this.safeSet(key, value);
  }

  deleteData(key: string) {
    this.safeDelete(key);
  }

  clearStorage() {
    if (this.isBrowser()) localStorage.clear();
  }

  // ============================================================
  // MODAL INFO STORAGE
  // ============================================================
  // saveModalData(mediaId: string, showingModal: boolean, mediaType: number, genreId: string) {
  //   const modalInfo: IModalInfo = {
  //     mediaId,
  //     showingModal,
  //     mediaType,
  //     genreId,
  //   };

  //   this.safeSet('modalInfo', JSON.stringify(modalInfo));
  //   if (this.isBrowser()) {
  //     localStorage.setItem("Email", email);
  //   }
  // }

  get getEmail(): string {
    if (this.isBrowser()) {
      return localStorage.getItem('Email') ?? 'No Email';
    }
    return 'No Email'; // SSR fallback
  }

// * logic for Modal Data
  get modalInfo(): IModalInfo | null {
    const data = this.safeGet('modalInfo');
    return data ? (JSON.parse(data) as IModalInfo) : null;
  }


  saveModalData(mediaId: string, showingModal: boolean, mediaType: number, genreId: string) {
    if (this.isBrowser()) {
      const ModalInfo = {
        mediaId,
        showingModal,
        mediaType,
        genreId: genreId,
      };
      console.log(ModalInfo);

      localStorage.setItem('modalInfo', JSON.stringify(ModalInfo));
    }
  }

  get getModalInfo() {
    if (this.isBrowser()) {
      const data = localStorage.getItem('modalInfo');
      return data ? JSON.parse(data) : null;
    }
    return null;
  }

  removeModalInfo() {
    if (this.isBrowser()) {
      localStorage.removeItem('modalInfo');
    }
  }
// * logic for Genre Data
  saveFilterGenreId(genreId: string) {
    if (this.isBrowser()) {
      localStorage.setItem('filterGenreId', genreId);
    }
  }

  get getFilterGenreId(): string {
    if (this.isBrowser()) {
      let filterGenreId = localStorage.getItem('filterGenreId');
      console.log('from stooorage' , filterGenreId);
      
      return filterGenreId ? filterGenreId : '';
    }
    return 'Not found';
  }
  removeSavedFilterId() {
    if (this.isBrowser()) {
      localStorage.removeItem('filterGenreId');
    }
  }


  saveUser(user: LoginResponse) {
    this.saveAccessToken(user.Data?.AccessToken as string);
    this.saveRefreshToken(user.Data?.RefreshToken as string);
    this.saveEmail(user.Data?.Email as string);

  }

   getProfileId(key:string = 'user_profile_id'){
   return this.safeGet(key)
  }

}
