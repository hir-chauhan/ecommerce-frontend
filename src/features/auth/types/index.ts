export interface LoginResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    token: string;
    user: {
      id: string;
      name: string;
      email: string;
      role: "USER" | "SELLER" | "ADMIN";
      status: "ACTIVE" | "BLOCKED";
    };
  };
}

export interface RegisterResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    id: string;
    name: string;
    email: string;
    role: "USER" | "SELLER" | "ADMIN";
    status: "ACTIVE" | "BLOCKED";
  };
}

export interface ForgotPasswordResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: null;
}

export interface ResetPasswordResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: null;
}
