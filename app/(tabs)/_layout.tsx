import React from "react";
import { Tabs } from "expo-router";
import { View, Text } from "react-native";
import { colors } from "@/theme";
import { useCartStore } from "@/store/cart.store";

function TabIcon({ name, focused, badge }: { name: string; focused: boolean; badge?: number }) {
  const icons: Record<string, string> = {
    Home: "🏠",
    Categories: "📂",
    Cart: "🛒",
    Wishlist: "♥",
    Profile: "👤",
  };

  return (
    <View style={{ alignItems: "center", justifyContent: "center" }}>
      <View>
        <Text style={{ fontSize: 22 }}>{icons[name] || "•"}</Text>
        {badge !== undefined && badge > 0 && (
          <View style={{
            position: "absolute", top: -4, right: -10,
            backgroundColor: colors.accent, borderRadius: 10,
            minWidth: 18, height: 18,
            alignItems: "center", justifyContent: "center",
          }}>
            <Text style={{ color: colors.white, fontSize: 10, fontWeight: "700" }}>{badge > 99 ? "99+" : badge}</Text>
          </View>
        )}
      </View>
    </View>
  );
}

export default function TabLayout() {
  const cartCount = useCartStore((s) => s.cart?.itemCount || 0);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          height: 65,
          paddingBottom: 8,
          paddingTop: 8,
          backgroundColor: colors.white,
          borderTopColor: colors.gray[100],
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.gray[400],
        tabBarLabelStyle: { fontSize: 11, fontWeight: "600" },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: "Inicio", tabBarIcon: ({ focused }) => <TabIcon name="Home" focused={focused} /> }}
      />
      <Tabs.Screen
        name="categories"
        options={{ title: "Categorías", tabBarIcon: ({ focused }) => <TabIcon name="Categories" focused={focused} /> }}
      />
      <Tabs.Screen
        name="cart"
        options={{ title: "Carrito", tabBarIcon: ({ focused }) => <TabIcon name="Cart" focused={focused} badge={cartCount} /> }}
      />
      <Tabs.Screen
        name="wishlist"
        options={{ title: "Favoritos", tabBarIcon: ({ focused }) => <TabIcon name="Wishlist" focused={focused} /> }}
      />
      <Tabs.Screen
        name="profile"
        options={{ title: "Perfil", tabBarIcon: ({ focused }) => <TabIcon name="Profile" focused={focused} /> }}
      />
    </Tabs>
  );
}
