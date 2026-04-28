import { cookies } from "next/headers";

export const AUTH_COOKIE_NAME = "auth_token";
export const MOCK_AUTH_TOKEN = "mock-auth-token";
export const VALID_EMAIL = "admin@example.com";
export const VALID_PASSWORD = "password123";

export const isValidCredentials = (email: string, password: string): boolean => {
  return email === VALID_EMAIL && password === VALID_PASSWORD;
};

export const isValidToken = (token: string | undefined): boolean => {
  return token === MOCK_AUTH_TOKEN;
};

export const getAuthTokenFromCookieStore = async (): Promise<string | undefined> => {
  const cookieStore = await cookies();
  return cookieStore.get(AUTH_COOKIE_NAME)?.value;
};
