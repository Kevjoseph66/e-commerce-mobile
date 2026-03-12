import React from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { useCategories } from "@/hooks";
import { LoadingScreen } from "@/components/ui";
import { colors } from "@/theme";

export default function CategoriesScreen() {
  const router = useRouter();
  const { data: categories, isLoading } = useCategories();

  if (isLoading) return <LoadingScreen />;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.white }} edges={["top"]}>
      <Text style={{ fontSize: 24, fontWeight: "700", color: colors.gray[800], paddingHorizontal: 16, paddingVertical: 16 }}>
        Categorías
      </Text>
      <FlatList
        data={categories}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 100 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => router.push(`/category/${item.id}`)}
            style={{
              flexDirection: "row", alignItems: "center",
              backgroundColor: colors.gray[50], borderRadius: 14,
              padding: 14, marginBottom: 10,
            }}
          >
            {item.imageUrl && (
              <Image
                source={{ uri: item.imageUrl }}
                style={{ width: 56, height: 56, borderRadius: 12 }}
                contentFit="cover"
              />
            )}
            <View style={{ flex: 1, marginLeft: 14 }}>
              <Text style={{ fontSize: 16, fontWeight: "600", color: colors.gray[800] }}>{item.name}</Text>
              {item.description && (
                <Text style={{ fontSize: 13, color: colors.gray[500], marginTop: 2 }} numberOfLines={1}>
                  {item.description}
                </Text>
              )}
            </View>
            <Text style={{ fontSize: 16, color: colors.gray[300] }}>›</Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}
