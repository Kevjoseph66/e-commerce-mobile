import axios from "axios";
import type { AxiosInstance, InternalAxiosRequestConfig } from "axios";
import auth from "@react-native-firebase/auth";
import { API_BASE_URL } from "@/constants";
import type { ApiResponse } from "@tuempresa/ecommerce-types";

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 15000,
      headers: { "Content-Type": "application/json" },
    });

    // Request interceptor: attach Firebase ID token
    this.client.interceptors.request.use(async (config: InternalAxiosRequestConfig) => {
      const user = auth().currentUser;
      if (user) {
        const token = await user.getIdToken();
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    // Response interceptor: unwrap ApiResponse
    this.client.interceptors.response.use(
      (response) => {
        const data = response.data as ApiResponse;
        if (data.success) {
          return { ...response, data: data.data };
        }
        return Promise.reject(new ApiError(data.message || "Unknown error", data.errorCode));
      },
      (error) => {
        if (axios.isAxiosError(error) && error.response?.data) {
          const data = error.response.data as ApiResponse;
          return Promise.reject(
            new ApiError(data.message || error.message, data.errorCode, error.response.status),
          );
        }
        return Promise.reject(new ApiError(error.message || "Network error"));
      },
    );
  }

  get instance() {
    return this.client;
  }

  async get<T>(url: string, params?: Record<string, unknown>): Promise<T> {
    const res = await this.client.get<T>(url, { params });
    return res.data;
  }

  async post<T>(url: string, data?: unknown): Promise<T> {
    const res = await this.client.post<T>(url, data);
    return res.data;
  }

  async patch<T>(url: string, data?: unknown): Promise<T> {
    const res = await this.client.patch<T>(url, data);
    return res.data;
  }

  async delete<T>(url: string): Promise<T> {
    const res = await this.client.delete<T>(url);
    return res.data;
  }
}

export class ApiError extends Error {
  errorCode?: string;
  statusCode?: number;

  constructor(message: string, errorCode?: string, statusCode?: number) {
    super(message);
    this.name = "ApiError";
    this.errorCode = errorCode;
    this.statusCode = statusCode;
  }
}

export const api = new ApiClient();
