export interface JwtPayload {
  sub: string;
  jti?: string;
}

export interface JwtUser extends JwtPayload {
  iat: number;
  exp: number;
}