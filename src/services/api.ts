import instance from "@/config/instance/instance";
import { ENDPOINTS } from "@/config/api/endpoints";

export const getProducts = async (params: any) => {
  const response = await instance.get({ url: ENDPOINTS.PRODUCTS.LIST, headers: params });
  if (response) {
    if (response.success && Array.isArray(response.data)) return response.data;
    if (Array.isArray(response)) return response;
    if (response.data && Array.isArray(response.data.data)) return response.data.data;
    if (response.data && Array.isArray(response.data)) return response.data;
  }
  return [];
};

export const getProductById = async (id: string) => {
  const response = await instance.get({ url: ENDPOINTS.PRODUCTS.VIEW(id) });
  if (response) {
    if (response.success && response.data) return response.data;
    if (response.data) return response.data;
  }
  return response;
};