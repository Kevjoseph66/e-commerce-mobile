import { create } from "zustand";
import auth, { type FirebaseAuthTypes } from "@react-native-firebase/auth";
import type { AuthUser } from "@tuempresa/ecommerce-types";
import { authApi } from "@/api";

interface AuthState {
  firebaseUser: FirebaseAuthTypes.User | null;
  user: AuthUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;

  setFirebaseUser: (user: FirebaseAuthTypes.User | null) => void;
  syncUser: () => Promise<void>;
  signOut: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  firebaseUser: null,
  user: null,
  isLoading: true,
  isAuthenticated: false,

  setFirebaseUser: (firebaseUser) => {
    set({ firebaseUser, isAuthenticated: !!firebaseUser });
    if (firebaseUser) {
      get().syncUser();
    } else {
      set({ user: null, isLoading: false });
    }
  },

  syncUser: async () => {
    const { firebaseUser } = get();
    if (!firebaseUser) return;

    try {
      const user = await authApi.syncUser({
        email: firebaseUser.email!,
        fullName: firebaseUser.displayName || undefined,
        phone: firebaseUser.phoneNumber || undefined,
      });
      set({ user, isLoading: false });
    } catch (error) {
      console.error("Failed to sync user:", error);
      set({ isLoading: false });
    }
  },

  signOut: async () => {
    await auth().signOut();
    set({ firebaseUser: null, user: null, isAuthenticated: false });
  },
}));
