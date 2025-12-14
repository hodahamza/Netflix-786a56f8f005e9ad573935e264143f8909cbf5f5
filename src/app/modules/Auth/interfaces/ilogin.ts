export interface Ilogin {}
export interface LoginResponse {
  Success: boolean;
  Message: string;
  Data: LoginData | null;
  Errors: any; // or string[] | null depending on your API
}

export interface LoginData {
  AccessToken: string;
  UserId: string;
  Email: string;
  RefreshToken: string;
  AccountStatus: number;
}
