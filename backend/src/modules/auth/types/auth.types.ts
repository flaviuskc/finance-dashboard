export interface AuthUser {
  id: string;
  name: string;
  email: string;
  iat: number;
  exp: number;
}

export interface AuthResponse {
  accessToken: string;
  user: AuthUser;
}