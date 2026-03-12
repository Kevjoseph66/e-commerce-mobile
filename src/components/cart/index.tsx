import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import type { CartItem as CartItemType } from "@tuempresa/ecommerce-types";
import { colors } from "@/theme";
import { QuantitySelector, Price } from "@/components/ui";

// ─── Cart Item Row ───────────────────────────────────────────────────────────

interface CartItemRowProps {
  item: CartItemType;
  onUpdateQuantity: (variantId: string, quantity: number) => void;
  onRemove: (variantId: string) => void;
}

export function CartItemRow({ item, onUpdateQuantity, onRemove }: CartItemRowProps) {
  const attrs = Object.entries(item.variantAttributes)
    .map(([k, v]) => `${v}`)
    .join(" · ");

  return (
    <View style={{
      flexDirection: "row",
      padding: 16,
      backgroundColor: colors.white,
      borderRadius: 14,
      marginBottom: 10,
    }}>
      {/* Image */}
      <Image
        source={{ uri: item.imageUrl || "https://placehold.co/100x100/e2e8f0/999" }}
        style={{ width: 80, height: 80, borderRadius: 10 }}
        contentFit="cover"
      />

      {/* Info */}
      <View style={{ flex: 1, marginLeft: 12, justifyContent: "space-between" }}>
        <View>
          <Text style={{ fontSize: 15, fontWeight: "600", color: colors.gray[800] }} numberOfLines={2}>
            {item.productName}
          </Text>
          {attrs && (
            <Text style={{ fontSize: 13, color: colors.gray[500], marginTop: 2 }}>{attrs}</Text>
          )}
        </View>

        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
          <Price price={item.unitPrice * item.quantity} size="sm" />
          <QuantitySelector
            value={item.quantity}
            max={item.availableStock}
            onChange={(qty) => onUpdateQuantity(item.variantId, qty)}
          />
        </View>
      </View>

      {/* Remove */}
      <TouchableOpacity
        onPress={() => onRemove(item.variantId)}
        style={{ position: "absolute", top: 8, right: 8, padding: 4 }}
      >
        <Text style={{ fontSize: 18, color: colors.gray[400] }}>✕</Text>
      </TouchableOpacity>
    </View>
  );
}

// ─── Cart Summary ────────────────────────────────────────────────────────────

interface CartSummaryProps {
  subtotal: number;
  discount?: number;
  total: number;
  onCheckout: () => void;
  isLoading?: boolean;
}

export function CartSummary({ subtotal, discount = 0, total, onCheckout, isLoading }: CartSummaryProps) {
  return (
    <View style={{
      backgroundColor: colors.white,
      padding: 20,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: -3 },
      shadowOpacity: 0.08,
      shadowRadius: 10,
      elevation: 10,
    }}>
      <View style={{ gap: 8, marginBottom: 16 }}>
        <Row label="Subtotal" value={`$${subtotal.toFixed(2)}`} />
        {discount > 0 && <Row label="Descuento" value={`-$${discount.toFixed(2)}`} valueColor={colors.success} />}
        <View style={{ height: 1, backgroundColor: colors.gray[100], marginVertical: 4 }} />
        <Row label="Total" value={`$${total.toFixed(2)}`} bold />
      </View>

      <TouchableOpacity
        onPress={onCheckout}
        disabled={isLoading}
        style={{
          backgroundColor: colors.primary,
          paddingVertical: 16,
          borderRadius: 14,
          alignItems: "center",
        }}
      >
        <Text style={{ color: colors.white, fontSize: 16, fontWeight: "700" }}>
          {isLoading ? "Procesando..." : "Proceder al pago"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

function Row({ label, value, bold, valueColor }: { label: string; value: string; bold?: boolean; valueColor?: string }) {
  return (
    <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
      <Text style={{ fontSize: bold ? 16 : 14, fontWeight: bold ? "700" : "400", color: colors.gray[600] }}>{label}</Text>
      <Text style={{ fontSize: bold ? 16 : 14, fontWeight: bold ? "700" : "500", color: valueColor || colors.gray[800] }}>{value}</Text>
    </View>
  );
}
