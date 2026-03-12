import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useProducts } from "@/hooks";
import { ProductGrid } from "@/components/product";
import { LoadingScreen } from "@/components/ui";
import { colors } from "@/theme";

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { data, fetchNextPage, hasNextPage, isLoading } = useProducts({ category: id });

  const products = data?.pages.flatMap((p) => p.items) || [];

  if (isLoading) return <LoadingScreen />;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.white }} edges={["top"]}>
      <View style={{ flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: 12 }}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={{ fontSize: 18, color: colors.gray[500] }}>←</Text>
        </TouchableOpacity>
        <Text style={{ flex: 1, fontSize: 20, fontWeight: "700", color: colors.gray[800], textAlign: "center", marginRight: 18 }}>
          Productos
        </Text>
      </View>
      <ProductGrid products={products} onEndReached={() => hasNextPage && fetchNextPage()} />
    </SafeAreaView>
  );
}
