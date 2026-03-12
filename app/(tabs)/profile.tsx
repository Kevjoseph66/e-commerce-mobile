import React from "react";
import { View, Text, TouchableOpacity, ScrollView, Alert } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuthStore } from "@/store/auth.store";
import { EmptyState, Divider } from "@/components/ui";
import { colors } from "@/theme";

export default function ProfileScreen() {
  const router = useRouter();
  const { user, isAuthenticated, signOut } = useAuthStore();

  if (!isAuthenticated) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.white }}>
        <EmptyState
          title="Tu cuenta"
          subtitle="Inicia sesión para ver tu perfil"
          action={{ title: "Iniciar sesión", onPress: () => router.push("/(auth)/login") }}
        />
      </SafeAreaView>
    );
  }

  const menuItems = [
    { icon: "📦", label: "Mis órdenes", route: "/orders" },
    { icon: "📍", label: "Mis direcciones", route: "/addresses" },
    { icon: "⚙️", label: "Configuración", route: "/settings" },
  ];

  const handleSignOut = () => {
    Alert.alert("Cerrar sesión", "¿Estás seguro?", [
      { text: "Cancelar", style: "cancel" },
      { text: "Cerrar sesión", style: "destructive", onPress: signOut },
    ]);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.white }} edges={["top"]}>
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Header */}
        <View style={{ alignItems: "center", paddingVertical: 32 }}>
          <View style={{
            width: 80, height: 80, borderRadius: 40,
            backgroundColor: colors.primary,
            alignItems: "center", justifyContent: "center",
          }}>
            <Text style={{ fontSize: 32, color: colors.white, fontWeight: "700" }}>
              {user?.fullName?.[0]?.toUpperCase() || user?.email[0]?.toUpperCase() || "?"}
            </Text>
          </View>
          <Text style={{ fontSize: 20, fontWeight: "700", color: colors.gray[800], marginTop: 12 }}>
            {user?.fullName || "Sin nombre"}
          </Text>
          <Text style={{ fontSize: 14, color: colors.gray[500], marginTop: 4 }}>{user?.email}</Text>
        </View>

        <Divider />

        {/* Menu */}
        <View style={{ paddingHorizontal: 16, paddingTop: 8 }}>
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.route}
              onPress={() => router.push(item.route as any)}
              style={{
                flexDirection: "row", alignItems: "center",
                paddingVertical: 16, borderBottomWidth: 1,
                borderBottomColor: colors.gray[100],
              }}
            >
              <Text style={{ fontSize: 20, marginRight: 14 }}>{item.icon}</Text>
              <Text style={{ flex: 1, fontSize: 16, fontWeight: "500", color: colors.gray[700] }}>{item.label}</Text>
              <Text style={{ fontSize: 16, color: colors.gray[300] }}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Sign out */}
        <TouchableOpacity
          onPress={handleSignOut}
          style={{ marginHorizontal: 16, marginTop: 32, paddingVertical: 16, alignItems: "center" }}
        >
          <Text style={{ fontSize: 16, fontWeight: "600", color: colors.error }}>Cerrar sesión</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
