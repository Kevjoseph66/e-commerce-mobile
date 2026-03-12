import React from "react";
import { Text } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useWishlist, useToggleWishlist } from "@/hooks";
import { useAuthStore } from "@/store/auth.store";
import { ProductGrid } from "@/components/product";
import { EmptyState, LoadingScreen } from "@/components/ui";
import { colors } from "@/theme";

export default function WishlistScreen() {
  const router = useRouter();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const { data: items, isLoading } = useWishlist();
  const { remove } = useToggleWishlist();

  if (!isAuthenticated) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.white }}>
        <EmptyState
          title="Inicia sesión"
          subtitle="Guarda tus productos favoritos"
          action={{ title: "Iniciar sesión", onPress: () => router.push("/(auth)/login") }}
        />
      </SafeAreaView>
    );
  }

  if (isLoading) return <LoadingScreen />;

  const products = items?.filter((i) => i.product).map((i) => i.product!) || [];

  if (!products.length) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.white }}>
        <EmptyState
          title="Sin favoritos"
          subtitle="Toca el ♡ en los productos que te gusten"
          action={{ title: "Explorar", onPress: () => router.push("/(tabs)/") }}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.white }} edges={["top"]}>
      <Text style={{ fontSize: 24, fontWeight: "700", color: colors.gray[800], paddingHorizontal: 16, paddingVertical: 16 }}>
        Favoritos
      </Text>
      <ProductGrid
        products={products}
        wishlistedIds={new Set(products.map((p) => p.id))}
        onWishlistToggle={(id) => remove.mutate(id)}
      />
    </SafeAreaView>
  );
}
