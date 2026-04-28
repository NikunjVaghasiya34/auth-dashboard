export interface LoginRequestBody {
  email: string;
  password: string;
}

export interface LoginSuccessResponse {
  token: string;
  message: string;
}

export interface ErrorResponse {
  error: string;
}
