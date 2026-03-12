import { useQuery, useMutation, useQueryClient, useInfiniteQuery } from "@tanstack/react-query";
import {
  productsApi,
  categoriesApi,
  ordersApi,
  bannersApi,
  wishlistApi,
  addressesApi,
  couponsApi,
} from "@/api";
import { QUERY_KEYS, PAGINATION } from "@/constants";
import type { ProductFilters, SortParams } from "@tuempresa/ecommerce-types";

// ─── Products ────────────────────────────────────────────────────────────────

export function useProducts(filters?: ProductFilters & SortParams) {
  return useInfiniteQuery({
    queryKey: [QUERY_KEYS.products, filters],
    queryFn: ({ pageParam = 1 }) =>
      productsApi.getAll({ ...filters, page: pageParam, limit: PAGINATION.defaultLimit }),
    getNextPageParam: (lastPage) =>
      lastPage.hasNextPage ? lastPage.page + 1 : undefined,
    initialPageParam: 1,
  });
}

export function useProduct(slug: string) {
  return useQuery({
    queryKey: [QUERY_KEYS.product, slug],
    queryFn: () => productsApi.getBySlug(slug),
    enabled: !!slug,
  });
}

export function useSearchProducts(query: string) {
  return useInfiniteQuery({
    queryKey: [QUERY_KEYS.products, "search", query],
    queryFn: ({ pageParam = 1 }) => productsApi.search(query, pageParam),
    getNextPageParam: (lastPage) =>
      lastPage.hasNextPage ? lastPage.page + 1 : undefined,
    initialPageParam: 1,
    enabled: query.length >= 2,
  });
}

// ─── Categories ──────────────────────────────────────────────────────────────

export function useCategories() {
  return useQuery({
    queryKey: [QUERY_KEYS.categories],
    queryFn: categoriesApi.getAll,
    staleTime: 1000 * 60 * 30, // 30 min
  });
}

// ─── Orders ──────────────────────────────────────────────────────────────────

export function useOrders() {
  return useInfiniteQuery({
    queryKey: [QUERY_KEYS.orders],
    queryFn: ({ pageParam = 1 }) => ordersApi.getAll(pageParam),
    getNextPageParam: (lastPage) =>
      lastPage.hasNextPage ? lastPage.page + 1 : undefined,
    initialPageParam: 1,
  });
}

export function useOrder(id: string) {
  return useQuery({
    queryKey: [QUERY_KEYS.order, id],
    queryFn: () => ordersApi.getById(id),
    enabled: !!id,
  });
}

export function useCheckout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ordersApi.checkout,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.orders] });
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.cart] });
    },
  });
}

// ─── Banners ─────────────────────────────────────────────────────────────────

export function useBanners() {
  return useQuery({
    queryKey: [QUERY_KEYS.banners],
    queryFn: bannersApi.getActive,
    staleTime: 1000 * 60 * 5, // 5 min
  });
}

// ─── Wishlist ────────────────────────────────────────────────────────────────

export function useWishlist() {
  return useQuery({
    queryKey: [QUERY_KEYS.wishlist],
    queryFn: wishlistApi.getAll,
  });
}

export function useToggleWishlist() {
  const queryClient = useQueryClient();
  return {
    add: useMutation({
      mutationFn: wishlistApi.add,
      onSuccess: () => queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.wishlist] }),
    }),
    remove: useMutation({
      mutationFn: wishlistApi.remove,
      onSuccess: () => queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.wishlist] }),
    }),
  };
}

// ─── Addresses ───────────────────────────────────────────────────────────────

export function useAddresses() {
  return useQuery({
    queryKey: [QUERY_KEYS.addresses],
    queryFn: addressesApi.getAll,
  });
}

export function useCreateAddress() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: addressesApi.create,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.addresses] }),
  });
}

export function useDeleteAddress() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: addressesApi.delete,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.addresses] }),
  });
}

// ─── Coupons ─────────────────────────────────────────────────────────────────

export function useValidateCoupon() {
  return useMutation({
    mutationFn: couponsApi.validate,
  });
}
