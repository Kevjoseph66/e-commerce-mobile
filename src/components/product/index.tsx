import React from "react";
import { View, Text, TouchableOpacity, FlatList, Dimensions } from "react-native";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import type { ProductListItem } from "@tuempresa/ecommerce-types";
import { colors } from "@/theme";
import { Price } from "@/components/ui";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const CARD_WIDTH = (SCREEN_WIDTH - 48) / 2;

// ─── Product Card ────────────────────────────────────────────────────────────

interface ProductCardProps {
  product: ProductListItem;
  onWishlistToggle?: (productId: string) => void;
  isWishlisted?: boolean;
}

export function ProductCard({ product, onWishlistToggle, isWishlisted }: ProductCardProps) {
  const router = useRouter();

  return (
    <TouchableOpacity
      onPress={() => router.push(`/product/${product.slug}`)}
      style={{ width: CARD_WIDTH, marginBottom: 16 }}
      activeOpacity={0.7}
    >
      {/* Image */}
      <View style={{ backgroundColor: colors.gray[100], borderRadius: 14, overflow: "hidden", aspectRatio: 1 }}>
        <Image
          source={{ uri: product.primaryImage || "https://placehold.co/400x400/e2e8f0/999" }}
          style={{ width: "100%", height: "100%" }}
          contentFit="cover"
          transition={200}
        />
        {/* Wishlist button */}
        {onWishlistToggle && (
          <TouchableOpacity
            onPress={() => onWishlistToggle(product.id)}
            style={{
              position: "absolute",
              top: 8,
              right: 8,
              width: 32,
              height: 32,
              borderRadius: 16,
              backgroundColor: colors.white,
              alignItems: "center",
              justifyContent: "center",
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 1 },
              shadowOpacity: 0.1,
              shadowRadius: 3,
              elevation: 2,
            }}
          >
            <Text style={{ fontSize: 16, color: isWishlisted ? colors.accent : colors.gray[300] }}>
              {isWishlisted ? "♥" : "♡"}
            </Text>
          </TouchableOpacity>
        )}
        {/* Out of stock overlay */}
        {!product.inStock && (
          <View style={{
            position: "absolute", bottom: 0, left: 0, right: 0,
            backgroundColor: "rgba(0,0,0,0.6)", paddingVertical: 4,
          }}>
            <Text style={{ color: colors.white, textAlign: "center", fontSize: 12, fontWeight: "600" }}>Agotado</Text>
          </View>
        )}
      </View>

      {/* Info */}
      <View style={{ paddingTop: 8 }}>
        <Text style={{ fontSize: 14, fontWeight: "600", color: colors.gray[800] }} numberOfLines={2}>
          {product.name}
        </Text>
        {product.brand && (
          <Text style={{ fontSize: 12, color: colors.gray[500], marginTop: 2 }}>{product.brand}</Text>
        )}
        <View style={{ marginTop: 4 }}>
          <Price price={product.minPrice} size="sm" />
        </View>
      </View>
    </TouchableOpacity>
  );
}

// ─── Product Grid ────────────────────────────────────────────────────────────

interface ProductGridProps {
  products: ProductListItem[];
  onEndReached?: () => void;
  isLoading?: boolean;
  ListHeaderComponent?: React.ReactElement;
  wishlistedIds?: Set<string>;
  onWishlistToggle?: (productId: string) => void;
}

export function ProductGrid({
  products,
  onEndReached,
  isLoading,
  ListHeaderComponent,
  wishlistedIds,
  onWishlistToggle,
}: ProductGridProps) {
  return (
    <FlatList
      data={products}
      keyExtractor={(item) => item.id}
      numColumns={2}
      columnWrapperStyle={{ justifyContent: "space-between", paddingHorizontal: 16 }}
      contentContainerStyle={{ paddingBottom: 100 }}
      ListHeaderComponent={ListHeaderComponent}
      renderItem={({ item }) => (
        <ProductCard
          product={item}
          isWishlisted={wishlistedIds?.has(item.id)}
          onWishlistToggle={onWishlistToggle}
        />
      )}
      onEndReached={onEndReached}
      onEndReachedThreshold={0.5}
      showsVerticalScrollIndicator={false}
    />
  );
}
