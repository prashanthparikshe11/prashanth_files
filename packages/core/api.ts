import { ApiError, ApiOptions } from "./types";

export const API_BASE_URL = "http://192.168.1.5:5000/api/v1";

const buildHeaders = (options?: ApiOptions) => {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (options?.token) {
    headers.Authorization = `Bearer ${options.token}`;
  }
  return headers;
};

const request = async <T>(
  path: string,
  options?: RequestInit & ApiOptions
): Promise<T> => {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    headers: buildHeaders(options),
    ...options,
  });

  if (!res.ok) {
    const text = await res.text();
    const error: ApiError = {
      status: res.status,
      message: text || "Request failed",
    };
    throw error;
  }

  return res.json();
};

export const apiClient = {
  getHome: (options?: ApiOptions) => request("/users/home", options),
  getProducts: (options?: ApiOptions) => request("/products", options),
};
