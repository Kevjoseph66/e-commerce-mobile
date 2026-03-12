import React, { useEffect } from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import auth from "@react-native-firebase/auth";
import * as SplashScreen from "expo-splash-screen";
import { useAuthStore } from "@/store/auth.store";

SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      staleTime: 1000 * 60 * 2, // 2 min
      gcTime: 1000 * 60 * 10, // 10 min
    },
  },
});

export default function RootLayout() {
  const setFirebaseUser = useAuthStore((s) => s.setFirebaseUser);
  const isLoading = useAuthStore((s) => s.isLoading);

  useEffect(() => {
    const unsubscribe = auth().onAuthStateChanged((user) => {
      setFirebaseUser(user);
      SplashScreen.hideAsync();
    });
    return unsubscribe;
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <QueryClientProvider client={queryClient}>
          <StatusBar style="dark" />
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(onboarding)" />
            <Stack.Screen name="(auth)" />
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="product/[slug]" options={{ headerShown: false, animation: "slide_from_right" }} />
            <Stack.Screen name="category/[id]" options={{ headerShown: false, animation: "slide_from_right" }} />
            <Stack.Screen name="search" options={{ headerShown: false, animation: "fade" }} />
            <Stack.Screen name="checkout" options={{ headerShown: false, presentation: "modal" }} />
            <Stack.Screen name="order/[id]" options={{ headerShown: false, animation: "slide_from_right" }} />
            <Stack.Screen name="orders" options={{ headerShown: false, animation: "slide_from_right" }} />
            <Stack.Screen name="addresses" options={{ headerShown: false, animation: "slide_from_right" }} />
            <Stack.Screen name="settings" options={{ headerShown: false, animation: "slide_from_right" }} />
          </Stack>
        </QueryClientProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
