import React, { useState, useCallback } from "react";
import { View, Text, TouchableOpacity, RefreshControl } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useBanners, useCategories, useProducts } from "@/hooks";
import { useAuthStore } from "@/store/auth.store";
import { ProductGrid } from "@/components/product";
import { BannerCarousel, CategoryPills, SectionHeader } from "@/components/home";
import { LoadingScreen } from "@/components/ui";
import { colors } from "@/theme";

export default function HomeScreen() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const { data: banners } = useBanners();
  const { data: categories } = useCategories();
  const { data, fetchNextPage, hasNextPage, isLoading, refetch, isRefetching } = useProducts(
    selectedCategory ? { category: selectedCategory, featured: undefined } : { featured: true },
  );

  const products = data?.pages.flatMap((page) => page.items) || [];

  const Header = useCallback(
    () => (
      <View>
        {/* Greeting */}
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 16, paddingTop: 8, paddingBottom: 16 }}>
          <View>
            <Text style={{ fontSize: 22, fontWeight: "700", color: colors.gray[800] }}>
              Hola{user?.fullName ? `, ${user.fullName.split(" ")[0]}` : ""} 👋
            </Text>
            <Text style={{ fontSize: 14, color: colors.gray[500], marginTop: 2 }}>
              Descubre lo nuevo de hoy
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => router.push("/search")}
            style={{
              width: 42, height: 42, borderRadius: 21,
              backgroundColor: colors.gray[100],
              alignItems: "center", justifyContent: "center",
            }}
          >
            <Text style={{ fontSize: 18 }}>🔍</Text>
          </TouchableOpacity>
        </View>

        {/* Search bar */}
        <TouchableOpacity
          onPress={() => router.push("/search")}
          style={{
            marginHorizontal: 16, marginBottom: 20,
            backgroundColor: colors.gray[100], borderRadius: 12,
            paddingHorizontal: 16, paddingVertical: 14,
            flexDirection: "row", alignItems: "center",
          }}
        >
          <Text style={{ fontSize: 16, color: colors.gray[400] }}>Buscar productos...</Text>
        </TouchableOpacity>

        {/* Banners */}
        {banners && <BannerCarousel banners={banners} />}

        {/* Categories */}
        {categories && (
          <View style={{ marginBottom: 20 }}>
            <SectionHeader title="Categorías" onSeeAll={() => router.push("/(tabs)/categories")} />
            <CategoryPills categories={categories} selectedId={selectedCategory} onSelect={setSelectedCategory} />
          </View>
        )}

        {/* Products header */}
        <SectionHeader
          title={selectedCategory ? "Productos" : "Populares"}
          onSeeAll={() => router.push("/(tabs)/categories")}
        />
      </View>
    ),
    [banners, categories, selectedCategory, user],
  );

  if (isLoading && !products.length) return <LoadingScreen />;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.white }} edges={["top"]}>
      <ProductGrid
        products={products}
        ListHeaderComponent={<Header />}
        onEndReached={() => hasNextPage && fetchNextPage()}
      />
    </SafeAreaView>
  );
}
