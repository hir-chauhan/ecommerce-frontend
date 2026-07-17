import { create } from "zustand";

export interface User {
  id: string;
  name: string;
  email: string;
  role: "USER" | "SELLER" | "ADMIN";
  status: "ACTIVE" | "BLOCKED";
  isApprovedVendor?: boolean;
  phone?: string;
}

interface AuthStore {
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
  setUser: (user: User) => void;
}

export const useAuthStore = create<AuthStore>((set) => {
  // Safe retrieval from localStorage on client side
  const getInitialState = () => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("auth_token");
      const userStr = localStorage.getItem("auth_user");
      if (token && userStr) {
        try {
          const user = JSON.parse(userStr);
          return { token, user, isAuthenticated: true };
        } catch (_) {
          return { token: null, user: null, isAuthenticated: false };
        }
      }
    }
    return { token: null, user: null, isAuthenticated: false };
  };

  const initialState = getInitialState();

  return {
    ...initialState,
    login: (token, user) => {
      if (typeof window !== "undefined") {
        localStorage.setItem("auth_token", token);
        localStorage.setItem("auth_user", JSON.stringify(user));
      }
      set({ token, user, isAuthenticated: true });
    },
    logout: () => {
      if (typeof window !== "undefined") {
        localStorage.removeItem("auth_token");
        localStorage.removeItem("auth_user");
      }
      set({ token: null, user: null, isAuthenticated: false });
    },
    setUser: (user) => {
      if (typeof window !== "undefined") {
        localStorage.setItem("auth_user", JSON.stringify(user));
      }
      set({ user });
    },
  };
});
