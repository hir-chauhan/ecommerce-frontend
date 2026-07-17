import usePostData from "@/hooks/use-post-data";
import { useAuthStore } from "@/stores/use-auth-store";
import { ENDPOINTS } from "@/config/api/endpoints";
import instance from "@/config/instance/instance";
import {
  LoginResponse,
  RegisterResponse,
  ForgotPasswordResponse,
  ResetPasswordResponse,
} from "../types";

export const useAuthHook = () => {
  const { login: storeLogin, logout: storeLogout } = useAuthStore();

  const loginMutation = usePostData<any, any>({
    url: ENDPOINTS.AUTH.LOGIN,
  });

  const login = async (credentials: any) => {
    const response = await loginMutation.mutateAsync(credentials);
    const token = response?.data?.access_token || response?.access_token || response?.data?.token || response?.token;
    if (token) {
      const userProfile = await instance.get({
        url: ENDPOINTS.AUTH.PROFILE,
        headers: { Authorization: `Bearer ${token}` },
      });
      const userData = userProfile && userProfile.email ? userProfile : userProfile?.data;
      if (userData) {
        storeLogin(token, userData);
        return { success: true, message: "", user: userData };
      }
    }
    throw new Error(response?.message || "Invalid credentials or profile error");
  };

  const registerMutation = usePostData<RegisterResponse, any>({
    url: ENDPOINTS.AUTH.REGISTER,
  });

  const forgotPasswordMutation = usePostData<ForgotPasswordResponse, any>({
    url: ENDPOINTS.AUTH.FORGOT_PASSWORD,
  });

  const resetPasswordMutation = usePostData<ResetPasswordResponse, any>({
    url: ENDPOINTS.AUTH.RESET_PASSWORD,
  });

  return {
    login,
    isLoggingIn: loginMutation.isPending,
    loginError: loginMutation.error,

    register: registerMutation.mutateAsync,
    isRegistering: registerMutation.isPending,
    registerError: registerMutation.error,

    forgotPassword: forgotPasswordMutation.mutateAsync,
    isSubmittingForgot: forgotPasswordMutation.isPending,
    forgotPasswordError: forgotPasswordMutation.error,

    resetPassword: resetPasswordMutation.mutateAsync,
    isResetting: resetPasswordMutation.isPending,
    resetPasswordError: resetPasswordMutation.error,

    logout: storeLogout,
  };
};
