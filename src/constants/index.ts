import Constants from "expo-constants";

export const API_BASE_URL =
  Constants.expoConfig?.extra?.API_BASE_URL ||
  process.env.EXPO_PUBLIC_API_BASE_URL ||
  "http://localhost:4000/api/v1";

export const features = {
  enableWishlist: true,
  enableCoupons: true,
  enableBanners: true,
  enablePushNotifications: true,
  enableGuestCheckout: false,
  enableProductReviews: false,
  enableSocialLogin: {
    google: true,
    apple: true,
    facebook: false,
  },
} as const;

export const QUERY_KEYS = {
  products: "products",
  product: "product",
  categories: "categories",
  cart: "cart",
  orders: "orders",
  order: "order",
  banners: "banners",
  wishlist: "wishlist",
  addresses: "addresses",
  user: "user",
} as const;

export const PAGINATION = {
  defaultLimit: 20,
} as const;
