import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, Alert } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Linking from "expo-linking";
import { useAddresses, useCheckout } from "@/hooks";
import { useCartStore } from "@/store/cart.store";
import { Button, Input, Card, LoadingScreen } from "@/components/ui";
import { colors } from "@/theme";

export default function CheckoutScreen() {
  const router = useRouter();
  const cart = useCartStore((s) => s.cart);
  const { data: addresses, isLoading: loadingAddresses } = useAddresses();
  const checkout = useCheckout();

  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(null);
  const [couponCode, setCouponCode] = useState("");
  const [notes, setNotes] = useState("");

  if (loadingAddresses) return <LoadingScreen />;
  if (!cart || cart.items.length === 0) {
    router.replace("/(tabs)/cart");
    return null;
  }

  const handleCheckout = async () => {
    if (!selectedAddressId) return Alert.alert("Dirección", "Selecciona una dirección de envío");

    try {
      const result = await checkout.mutateAsync({
        addressId: selectedAddressId,
        couponCode: couponCode || undefined,
        notes: notes || undefined,
      });
      // Redirect to R4 payment URL
      await Linking.openURL(result.paymentUrl);
      router.replace("/(tabs)/");
    } catch (error: any) {
      Alert.alert("Error", error.message || "Error al procesar el checkout");
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.surface }}>
      <View style={{ flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: 12, backgroundColor: colors.white }}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={{ fontSize: 18, color: colors.gray[500] }}>←</Text>
        </TouchableOpacity>
        <Text style={{ flex: 1, fontSize: 20, fontWeight: "700", color: colors.gray[800], textAlign: "center", marginRight: 18 }}>
          Checkout
        </Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 120 }}>
        {/* Address selection */}
        <Card style={{ marginBottom: 16 }}>
          <Text style={{ fontSize: 16, fontWeight: "700", color: colors.gray[800], marginBottom: 12 }}>Dirección de envío</Text>
          {addresses?.map((addr) => (
            <TouchableOpacity
              key={addr.id}
              onPress={() => setSelectedAddressId(addr.id)}
              style={{
                padding: 12, borderRadius: 10, marginBottom: 8,
                borderWidth: 1.5,
                borderColor: selectedAddressId === addr.id ? colors.primary : colors.gray[200],
                backgroundColor: selectedAddressId === addr.id ? colors.primary + "08" : colors.white,
              }}
            >
              <Text style={{ fontWeight: "600", color: colors.gray[800] }}>{addr.label || addr.recipientName}</Text>
              <Text style={{ fontSize: 13, color: colors.gray[500], marginTop: 2 }}>
                {addr.addressLine1}, {addr.city}, {addr.state}
              </Text>
            </TouchableOpacity>
          ))}
          {(!addresses || addresses.length === 0) && (
            <Button title="Agregar dirección" variant="outline" size="sm" onPress={() => router.push("/addresses")} />
          )}
        </Card>

        {/* Coupon */}
        <Card style={{ marginBottom: 16 }}>
          <Text style={{ fontSize: 16, fontWeight: "700", color: colors.gray[800], marginBottom: 12 }}>Cupón de descuento</Text>
          <Input
            placeholder="Código de cupón"
            value={couponCode}
            onChangeText={(t) => setCouponCode(t.toUpperCase())}
            autoCapitalize="characters"
          />
        </Card>

        {/* Notes */}
        <Card style={{ marginBottom: 16 }}>
          <Input label="Notas (opcional)" placeholder="Instrucciones especiales..." value={notes} onChangeText={setNotes} multiline />
        </Card>

        {/* Summary */}
        <Card>
          <Text style={{ fontSize: 16, fontWeight: "700", color: colors.gray[800], marginBottom: 12 }}>Resumen</Text>
          <View style={{ gap: 6 }}>
            <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
              <Text style={{ color: colors.gray[500] }}>Productos ({cart.itemCount})</Text>
              <Text style={{ fontWeight: "600" }}>${cart.subtotal.toFixed(2)}</Text>
            </View>
            <View style={{ height: 1, backgroundColor: colors.gray[100], marginVertical: 8 }} />
            <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
              <Text style={{ fontSize: 16, fontWeight: "700" }}>Total</Text>
              <Text style={{ fontSize: 16, fontWeight: "700", color: colors.primary }}>${cart.subtotal.toFixed(2)}</Text>
            </View>
          </View>
        </Card>
      </ScrollView>

      <View style={{ padding: 16, backgroundColor: colors.white, borderTopWidth: 1, borderTopColor: colors.gray[100] }}>
        <Button title="Confirmar y pagar" onPress={handleCheckout} loading={checkout.isPending} size="lg" />
      </View>
    </SafeAreaView>
  );
}
