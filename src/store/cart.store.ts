import { create } from "zustand";
import type { Cart } from "@tuempresa/ecommerce-types";
import { cartApi } from "@/api";

interface CartState {
  cart: Cart | null;
  isLoading: boolean;

  fetchCart: () => Promise<void>;
  addItem: (productId: string, variantId: string, quantity?: number) => Promise<void>;
  updateQuantity: (variantId: string, quantity: number) => Promise<void>;
  removeItem: (variantId: string) => Promise<void>;
  clearCart: () => Promise<void>;
}

export const useCartStore = create<CartState>((set) => ({
  cart: null,
  isLoading: false,

  fetchCart: async () => {
    set({ isLoading: true });
    try {
      const cart = await cartApi.get();
      set({ cart, isLoading: false });
    } catch {
      set({ isLoading: false });
    }
  },

  addItem: async (productId, variantId, quantity = 1) => {
    try {
      const cart = await cartApi.addItem({ productId, variantId, quantity });
      set({ cart });
    } catch (error) {
      throw error;
    }
  },

  updateQuantity: async (variantId, quantity) => {
    try {
      const cart = await cartApi.updateItem(variantId, { quantity });
      set({ cart });
    } catch (error) {
      throw error;
    }
  },

  removeItem: async (variantId) => {
    try {
      const cart = await cartApi.removeItem(variantId);
      set({ cart });
    } catch (error) {
      throw error;
    }
  },

  clearCart: async () => {
    try {
      await cartApi.clear();
      set({ cart: null });
    } catch (error) {
      throw error;
    }
  },
}));
