import axios from "axios";
import { useAuthStore } from "@/stores/use-auth-store";
import { API_BASE_URL } from "@/config/api/endpoints";

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    const data = error.response?.data;
    if (data) {
      const message = data.message;
      if (message) {
        const errorMsg = Array.isArray(message) ? message.join(", ") : message;
        return Promise.reject(new Error(errorMsg));
      }
    }
    return Promise.reject(error);
  }
);

// Implement custom interface to support instance.get({ url }) and returns res.data
const instance = {
  get: async ({ url, headers }: { url: string; headers?: any }) => {
    const res = await axiosInstance.get(url, { headers });
    return res.data;
  },
  post: async ({ url, data, headers }: { url: string; data?: any; headers?: any }) => {
    const res = await axiosInstance.post(url, data, { headers });
    return res.data;
  },
  put: async ({ url, data, headers }: { url: string; data?: any; headers?: any }) => {
    const res = await axiosInstance.put(url, data, { headers });
    return res.data;
  },
  patch: async ({ url, data, headers }: { url: string; data?: any; headers?: any }) => {
    const res = await axiosInstance.patch(url, data, { headers });
    return res.data;
  },
  delete: async ({ url, headers }: { url: string; headers?: any }) => {
    const res = await axiosInstance.delete(url, { headers });
    return res.data;
  },
};

export default instance;
