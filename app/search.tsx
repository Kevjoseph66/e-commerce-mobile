import React, { useState, useCallback } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSearchProducts } from "@/hooks";
import { ProductGrid } from "@/components/product";
import { EmptyState } from "@/components/ui";
import { colors } from "@/theme";

export default function SearchScreen() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  // Simple debounce
  const handleChange = useCallback((text: string) => {
    setQuery(text);
    const timeout = setTimeout(() => setDebouncedQuery(text), 400);
    return () => clearTimeout(timeout);
  }, []);

  const { data, fetchNextPage, hasNextPage, isLoading } = useSearchProducts(debouncedQuery);
  const products = data?.pages.flatMap((p) => p.items) || [];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.white }} edges={["top"]}>
      {/* Search header */}
      <View style={{ flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: 12, gap: 12 }}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={{ fontSize: 18, color: colors.gray[500] }}>←</Text>
        </TouchableOpacity>
        <View style={{
          flex: 1, flexDirection: "row", alignItems: "center",
          backgroundColor: colors.gray[100], borderRadius: 12, paddingHorizontal: 14,
        }}>
          <Text style={{ fontSize: 16, marginRight: 8 }}>🔍</Text>
          <TextInput
            placeholder="Buscar productos..."
            value={query}
            onChangeText={handleChange}
            autoFocus
            style={{ flex: 1, paddingVertical: 12, fontSize: 16, color: colors.gray[800] }}
            placeholderTextColor={colors.gray[400]}
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => { setQuery(""); setDebouncedQuery(""); }}>
              <Text style={{ fontSize: 16, color: colors.gray[400] }}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Results */}
      {debouncedQuery.length < 2 ? (
        <EmptyState title="Busca productos" subtitle="Escribe al menos 2 caracteres para buscar" />
      ) : products.length === 0 && !isLoading ? (
        <EmptyState title="Sin resultados" subtitle={`No encontramos productos para "${debouncedQuery}"`} />
      ) : (
        <ProductGrid products={products} onEndReached={() => hasNextPage && fetchNextPage()} />
      )}
    </SafeAreaView>
  );
}
