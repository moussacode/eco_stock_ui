
export interface TokenResponse {
  access: string;
  refresh: string;
}

export interface RefreshResponse {
  access: string;
}

export interface LoginPayload {
  username: string;
  password: string;
}