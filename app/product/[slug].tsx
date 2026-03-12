import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, FlatList, Dimensions, Alert } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { useProduct } from "@/hooks";
import { useCartStore } from "@/store/cart.store";
import { useAuthStore } from "@/store/auth.store";
import { Button, Price, Badge, LoadingScreen } from "@/components/ui";
import { colors } from "@/theme";
import type { ProductVariant } from "@tuempresa/ecommerce-types";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

export default function ProductDetailScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const router = useRouter();
  const { data: product, isLoading } = useProduct(slug);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const addItem = useCartStore((s) => s.addItem);

  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const [imageIndex, setImageIndex] = useState(0);
  const [addingToCart, setAddingToCart] = useState(false);

  if (isLoading || !product) return <LoadingScreen />;

  // Group variants by attribute type
  const attributeGroups = new Map<string, Set<string>>();
  product.variants.forEach((v) => {
    Object.entries(v.attributes).forEach(([key, value]) => {
      if (!attributeGroups.has(key)) attributeGroups.set(key, new Set());
      attributeGroups.get(key)!.add(value);
    });
  });

  const handleAddToCart = async () => {
    if (!isAuthenticated) return router.push("/(auth)/login");
    if (!selectedVariant) return Alert.alert("Selecciona", "Elige una variante antes de agregar al carrito");
    if (selectedVariant.stock <= 0) return Alert.alert("Agotado", "Esta variante no tiene stock");

    setAddingToCart(true);
    try {
      await addItem(product.id, selectedVariant.id, 1);
      Alert.alert("Agregado", `${product.name} agregado al carrito`);
    } catch (error: any) {
      Alert.alert("Error", error.message || "No se pudo agregar");
    } finally {
      setAddingToCart(false);
    }
  };

  const currentPrice = selectedVariant ? selectedVariant.price : product.basePrice;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.white }} edges={["top"]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Back button */}
        <TouchableOpacity
          onPress={() => router.back()}
          style={{
            position: "absolute", top: 8, left: 16, zIndex: 10,
            width: 40, height: 40, borderRadius: 20,
            backgroundColor: "rgba(255,255,255,0.9)",
            alignItems: "center", justifyContent: "center",
          }}
        >
          <Text style={{ fontSize: 18 }}>←</Text>
        </TouchableOpacity>

        {/* Image carousel */}
        <FlatList
          data={product.images}
          keyExtractor={(item) => item.id}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={(e) => setImageIndex(Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH))}
          renderItem={({ item }) => (
            <Image
              source={{ uri: item.url }}
              style={{ width: SCREEN_WIDTH, height: SCREEN_WIDTH }}
              contentFit="cover"
              transition={200}
            />
          )}
        />
        {/* Image dots */}
        {product.images.length > 1 && (
          <View style={{ flexDirection: "row", justifyContent: "center", paddingVertical: 12, gap: 6 }}>
            {product.images.map((_, i) => (
              <View key={i} style={{ width: i === imageIndex ? 20 : 6, height: 6, borderRadius: 3, backgroundColor: i === imageIndex ? colors.primary : colors.gray[300] }} />
            ))}
          </View>
        )}

        {/* Product info */}
        <View style={{ padding: 16 }}>
          {product.category && (
            <Text style={{ fontSize: 13, color: colors.gray[500], marginBottom: 4 }}>{product.category.name}</Text>
          )}
          <Text style={{ fontSize: 22, fontWeight: "700", color: colors.gray[800], marginBottom: 8 }}>
            {product.name}
          </Text>
          {product.brand && <Badge text={product.brand} bgColor={colors.gray[100]} color={colors.gray[600]} />}

          <View style={{ marginTop: 12 }}>
            <Price price={Number(currentPrice)} size="lg" />
          </View>

          {/* Variant selectors */}
          {Array.from(attributeGroups.entries()).map(([attrName, values]) => (
            <View key={attrName} style={{ marginTop: 20 }}>
              <Text style={{ fontSize: 15, fontWeight: "600", color: colors.gray[700], marginBottom: 10 }}>
                {attrName.charAt(0).toUpperCase() + attrName.slice(1)}
              </Text>
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
                {Array.from(values).map((value) => {
                  const matchingVariant = product.variants.find(
                    (v) => v.attributes[attrName] === value && (
                      !selectedVariant ||
                      Object.entries(selectedVariant.attributes).every(
                        ([k, sv]) => k === attrName || v.attributes[k] === sv,
                      )
                    ),
                  );
                  const isSelected = selectedVariant?.attributes[attrName] === value;
                  const isOutOfStock = matchingVariant ? matchingVariant.stock <= 0 : false;

                  return (
                    <TouchableOpacity
                      key={value}
                      onPress={() => matchingVariant && setSelectedVariant(matchingVariant)}
                      style={{
                        paddingHorizontal: 16, paddingVertical: 10,
                        borderRadius: 10, borderWidth: 1.5,
                        borderColor: isSelected ? colors.primary : colors.gray[200],
                        backgroundColor: isSelected ? colors.primary : colors.white,
                        opacity: isOutOfStock ? 0.4 : 1,
                      }}
                    >
                      <Text style={{ fontSize: 14, fontWeight: "600", color: isSelected ? colors.white : colors.gray[700] }}>
                        {value}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          ))}

          {/* Description */}
          {product.description && (
            <View style={{ marginTop: 24 }}>
              <Text style={{ fontSize: 15, fontWeight: "600", color: colors.gray[700], marginBottom: 8 }}>Descripción</Text>
              <Text style={{ fontSize: 14, color: colors.gray[600], lineHeight: 22 }}>{product.description}</Text>
            </View>
          )}

          {/* Stock info */}
          {selectedVariant && (
            <Text style={{ fontSize: 13, color: selectedVariant.stock > 0 ? colors.success : colors.error, marginTop: 12 }}>
              {selectedVariant.stock > 0 ? `${selectedVariant.stock} disponibles` : "Agotado"}
            </Text>
          )}
        </View>
      </ScrollView>

      {/* Bottom CTA */}
      <View style={{
        flexDirection: "row", padding: 16, gap: 12,
        backgroundColor: colors.white,
        borderTopWidth: 1, borderTopColor: colors.gray[100],
      }}>
        <Button title="Comprar ahora" variant="secondary" style={{ flex: 1 }} onPress={handleAddToCart} />
        <Button title="Agregar al carrito" style={{ flex: 1 }} onPress={handleAddToCart} loading={addingToCart} />
      </View>
    </SafeAreaView>
  );
}
