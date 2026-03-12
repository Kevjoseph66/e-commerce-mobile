import { api } from "./client";
import type {
  AuthUser,
  SyncUserPayload,
  ProductListItem,
  ProductDetail,
  PaginatedResponse,
  ProductFilters,
  SortParams,
  PaginationParams,
  Category,
  Cart,
  AddToCartPayload,
  UpdateCartItemPayload,
  OrderListItem,
  OrderDetail,
  CheckoutPayload,
  CheckoutResponse,
  Banner,
  WishlistItem,
  Address,
  CreateAddressPayload,
  UpdateAddressPayload,
  ValidateCouponPayload,
  ValidateCouponResponse,
} from "@tuempresa/ecommerce-types";

// ─── Auth ────────────────────────────────────────────────────────────────────

export const authApi = {
  syncUser: (data: SyncUserPayload) => api.post<AuthUser>("/auth/sync", data),

  getMe: () => api.get<AuthUser>("/auth/me"),
};

// ─── Products ────────────────────────────────────────────────────────────────

export const productsApi = {
  getAll: (params?: ProductFilters & SortParams & PaginationParams) =>
    api.get<PaginatedResponse<ProductListItem>>("/products", params as Record<string, unknown>),

  getBySlug: (slug: string) => api.get<ProductDetail>(`/products/${slug}`),

  search: (query: string, page = 1) =>
    api.get<PaginatedResponse<ProductListItem>>("/products", { search: query, page }),
};

// ─── Categories ──────────────────────────────────────────────────────────────

export const categoriesApi = {
  getAll: () => api.get<Category[]>("/categories"),
};

// ─── Cart ────────────────────────────────────────────────────────────────────

export const cartApi = {
  get: () => api.get<Cart>("/cart"),

  addItem: (data: AddToCartPayload) => api.post<Cart>("/cart/items", data),

  updateItem: (variantId: string, data: UpdateCartItemPayload) =>
    api.patch<Cart>(`/cart/items/${variantId}`, data),

  removeItem: (variantId: string) => api.delete<Cart>(`/cart/items/${variantId}`),

  clear: () => api.delete<void>("/cart"),
};

// ─── Orders ──────────────────────────────────────────────────────────────────

export const ordersApi = {
  checkout: (data: CheckoutPayload) => api.post<CheckoutResponse>("/orders/checkout", data),

  getAll: (page = 1, limit = 20) =>
    api.get<PaginatedResponse<OrderListItem>>("/orders", { page, limit }),

  getById: (id: string) => api.get<OrderDetail>(`/orders/${id}`),
};

// ─── Banners ─────────────────────────────────────────────────────────────────

export const bannersApi = {
  getActive: () => api.get<Banner[]>("/banners"),
};

// ─── Wishlist ────────────────────────────────────────────────────────────────

export const wishlistApi = {
  getAll: () => api.get<WishlistItem[]>("/users/wishlist"),

  add: (productId: string) => api.post<WishlistItem>(`/users/wishlist/${productId}`),

  remove: (productId: string) => api.delete<void>(`/users/wishlist/${productId}`),
};

// ─── Addresses ───────────────────────────────────────────────────────────────

export const addressesApi = {
  getAll: () => api.get<Address[]>("/users/addresses"),

  create: (data: CreateAddressPayload) => api.post<Address>("/users/addresses", data),

  update: (id: string, data: UpdateAddressPayload) =>
    api.patch<Address>(`/users/addresses/${id}`, data),

  delete: (id: string) => api.delete<void>(`/users/addresses/${id}`),
};

// ─── Coupons ─────────────────────────────────────────────────────────────────

export const couponsApi = {
  validate: (data: ValidateCouponPayload) =>
    api.post<ValidateCouponResponse>("/coupons/validate", data),
};
