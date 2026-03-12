import React from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useOrder } from "@/hooks";
import { Badge, Card, LoadingScreen, Price } from "@/components/ui";
import { ORDER_STATUS_LABELS, ORDER_STATUS_COLORS, formatDate } from "@tuempresa/ecommerce-types";
import { colors } from "@/theme";

export default function OrderDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { data: order, isLoading } = useOrder(id);

  if (isLoading || !order) return <LoadingScreen />;

  const addr = order.shippingAddress as any;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.surface }} edges={["top"]}>
      <View style={{ flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: 12, backgroundColor: colors.white }}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={{ fontSize: 18, color: colors.gray[500] }}>←</Text>
        </TouchableOpacity>
        <Text style={{ flex: 1, fontSize: 20, fontWeight: "700", color: colors.gray[800], textAlign: "center", marginRight: 18 }}>
          {order.orderNumber}
        </Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 100 }}>
        {/* Status */}
        <Card style={{ marginBottom: 16, alignItems: "center" }}>
          <Badge
            text={ORDER_STATUS_LABELS[order.status as keyof typeof ORDER_STATUS_LABELS] || order.status}
            bgColor={(ORDER_STATUS_COLORS as Record<string, string>)[order.status] || colors.gray[400]}
          />
          <Text style={{ fontSize: 13, color: colors.gray[500], marginTop: 8 }}>
            {formatDate(order.createdAt as any as string, { includeTime: true })}
          </Text>
        </Card>

        {/* Items */}
        <Card style={{ marginBottom: 16 }}>
          <Text style={{ fontSize: 16, fontWeight: "700", marginBottom: 12 }}>Productos</Text>
          {order.items.map((item) => (
            <View key={item.id} style={{ flexDirection: "row", justifyContent: "space-between", paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: colors.gray[100] }}>
              <View style={{ flex: 1 }}>
                <Text style={{ fontWeight: "500" }}>{item.productName}</Text>
                <Text style={{ fontSize: 12, color: colors.gray[500] }}>
                  {Object.values(item.variantAttributes as Record<string, string>).join(" · ")} × {item.quantity}
                </Text>
              </View>
              <Text style={{ fontWeight: "600" }}>${Number(item.totalPrice).toFixed(2)}</Text>
            </View>
          ))}
        </Card>

        {/* Totals */}
        <Card style={{ marginBottom: 16 }}>
          <View style={{ gap: 6 }}>
            <Row label="Subtotal" value={`$${Number(order.subtotal).toFixed(2)}`} />
            {Number(order.discount) > 0 && <Row label="Descuento" value={`-$${Number(order.discount).toFixed(2)}`} />}
            <View style={{ height: 1, backgroundColor: colors.gray[100], marginVertical: 4 }} />
            <Row label="Total" value={`$${Number(order.total).toFixed(2)}`} bold />
          </View>
        </Card>

        {/* Shipping */}
        {addr && (
          <Card>
            <Text style={{ fontSize: 16, fontWeight: "700", marginBottom: 8 }}>Dirección de envío</Text>
            <Text style={{ color: colors.gray[600] }}>{addr.recipientName}</Text>
            <Text style={{ color: colors.gray[500], fontSize: 13 }}>
              {addr.addressLine1}, {addr.city}, {addr.state}
            </Text>
          </Card>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
      <Text style={{ fontSize: bold ? 16 : 14, fontWeight: bold ? "700" : "400", color: colors.gray[600] }}>{label}</Text>
      <Text style={{ fontSize: bold ? 16 : 14, fontWeight: bold ? "700" : "500" }}>{value}</Text>
    </View>
  );
}
