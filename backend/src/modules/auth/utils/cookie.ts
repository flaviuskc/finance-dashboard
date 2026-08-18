import {
  REFRESH_TOKEN_COOKIE_PATH,
  REFRESH_TOKEN_DAYS,
} from "../constants/auth.constants.js";

export const refreshTokenCookieOptions = {
  httpOnly: true,
  secure: "auto" as const,
  sameSite: "strict" as const,
  path: REFRESH_TOKEN_COOKIE_PATH,
  maxAge: REFRESH_TOKEN_DAYS * 24 * 60 * 60,
};
