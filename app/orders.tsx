import React from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { useOrders } from "@/hooks";
import { Badge, LoadingScreen, EmptyState } from "@/components/ui";
import { ORDER_STATUS_LABELS, ORDER_STATUS_COLORS } from "@tuempresa/ecommerce-types";
import { formatOrderDate } from "@tuempresa/ecommerce-types";
import { colors } from "@/theme";

export default function OrdersScreen() {
  const router = useRouter();
  const { data, fetchNextPage, hasNextPage, isLoading } = useOrders();
  const orders = data?.pages.flatMap((p) => p.items) || [];

  if (isLoading) return <LoadingScreen />;
  if (!orders.length) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.white }}>
        <EmptyState title="Sin órdenes" subtitle="Aún no has realizado ninguna compra" action={{ title: "Explorar", onPress: () => router.push("/(tabs)/") }} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.white }} edges={["top"]}>
      <View style={{ flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: 12 }}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={{ fontSize: 18, color: colors.gray[500] }}>←</Text>
        </TouchableOpacity>
        <Text style={{ flex: 1, fontSize: 20, fontWeight: "700", color: colors.gray[800], textAlign: "center", marginRight: 18 }}>Mis órdenes</Text>
      </View>

      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
        onEndReached={() => hasNextPage && fetchNextPage()}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => router.push(`/order/${item.id}`)}
            style={{ flexDirection: "row", padding: 14, backgroundColor: colors.gray[50], borderRadius: 14, marginBottom: 10, alignItems: "center" }}
          >
            {item.previewImage && (
              <Image source={{ uri: item.previewImage }} style={{ width: 56, height: 56, borderRadius: 10 }} contentFit="cover" />
            )}
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={{ fontWeight: "600", color: colors.gray[800] }}>{item.orderNumber}</Text>
              <Text style={{ fontSize: 12, color: colors.gray[500], marginTop: 2 }}>{formatOrderDate(item.createdAt)}</Text>
              <View style={{ flexDirection: "row", alignItems: "center", marginTop: 6, gap: 8 }}>
                <Badge
                  text={ORDER_STATUS_LABELS[item.status as keyof typeof ORDER_STATUS_LABELS] || item.status}
                  bgColor={(ORDER_STATUS_COLORS as Record<string, string>)[item.status] || colors.gray[400]}
                />
                <Text style={{ fontWeight: "700", color: colors.gray[800] }}>${item.total.toFixed(2)}</Text>
              </View>
            </View>
            <Text style={{ fontSize: 16, color: colors.gray[300] }}>›</Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}
