import React, { useEffect } from "react";
import { View, Text, FlatList } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useCartStore } from "@/store/cart.store";
import { useAuthStore } from "@/store/auth.store";
import { CartItemRow, CartSummary } from "@/components/cart";
import { EmptyState, LoadingScreen } from "@/components/ui";
import { colors } from "@/theme";

export default function CartScreen() {
  const router = useRouter();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const { cart, isLoading, fetchCart, updateQuantity, removeItem } = useCartStore();

  useEffect(() => {
    if (isAuthenticated) fetchCart();
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.white }}>
        <EmptyState
          title="Inicia sesión"
          subtitle="Para ver tu carrito necesitas una cuenta"
          action={{ title: "Iniciar sesión", onPress: () => router.push("/(auth)/login") }}
        />
      </SafeAreaView>
    );
  }

  if (isLoading) return <LoadingScreen />;

  if (!cart || cart.items.length === 0) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.white }}>
        <EmptyState
          title="Carrito vacío"
          subtitle="Agrega productos para empezar a comprar"
          action={{ title: "Explorar productos", onPress: () => router.push("/(tabs)/") }}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.surface }} edges={["top"]}>
      <Text style={{ fontSize: 24, fontWeight: "700", color: colors.gray[800], paddingHorizontal: 16, paddingVertical: 16 }}>
        Carrito ({cart.itemCount})
      </Text>

      <FlatList
        data={cart.items}
        keyExtractor={(item) => item.variantId}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 20 }}
        renderItem={({ item }) => (
          <CartItemRow
            item={item}
            onUpdateQuantity={updateQuantity}
            onRemove={removeItem}
          />
        )}
      />

      <CartSummary
        subtotal={cart.subtotal}
        total={cart.subtotal}
        onCheckout={() => router.push("/checkout")}
      />
    </SafeAreaView>
  );
}
