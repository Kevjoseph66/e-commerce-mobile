import React, { useState, useRef } from "react";
import { View, Text, FlatList, Dimensions, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import * as SecureStore from "expo-secure-store";
import { Button } from "@/components/ui";
import { colors } from "@/theme";

const { width } = Dimensions.get("window");

const slides = [
  { id: "1", emoji: "🛍️", title: "Descubre lo mejor", subtitle: "Explora miles de productos de las mejores marcas a precios increíbles" },
  { id: "2", emoji: "🚀", title: "Envío rápido", subtitle: "Recibe tus pedidos de forma rápida y segura directamente en tu puerta" },
  { id: "3", emoji: "💳", title: "Pago seguro", subtitle: "Compra con confianza usando métodos de pago seguros y protegidos" },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const handleNext = async () => {
    if (currentIndex < slides.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
      setCurrentIndex(currentIndex + 1);
    } else {
      await SecureStore.setItemAsync("onboarding_done", "true");
      router.replace("/(tabs)/");
    }
  };

  const handleSkip = async () => {
    await SecureStore.setItemAsync("onboarding_done", "true");
    router.replace("/(tabs)/");
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.white }}>
      <View style={{ flex: 1 }}>
        {/* Skip */}
        <TouchableOpacity onPress={handleSkip} style={{ alignSelf: "flex-end", padding: 16 }}>
          <Text style={{ fontSize: 16, color: colors.gray[400], fontWeight: "500" }}>Saltar</Text>
        </TouchableOpacity>

        {/* Slides */}
        <FlatList
          ref={flatListRef}
          data={slides}
          keyExtractor={(item) => item.id}
          horizontal
          pagingEnabled
          scrollEnabled={false}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={{ width, alignItems: "center", justifyContent: "center", paddingHorizontal: 40 }}>
              <Text style={{ fontSize: 80, marginBottom: 32 }}>{item.emoji}</Text>
              <Text style={{ fontSize: 28, fontWeight: "700", color: colors.primary, textAlign: "center", marginBottom: 16 }}>
                {item.title}
              </Text>
              <Text style={{ fontSize: 16, color: colors.gray[500], textAlign: "center", lineHeight: 24 }}>
                {item.subtitle}
              </Text>
            </View>
          )}
        />

        {/* Dots + Button */}
        <View style={{ paddingHorizontal: 24, paddingBottom: 32 }}>
          <View style={{ flexDirection: "row", justifyContent: "center", marginBottom: 32, gap: 8 }}>
            {slides.map((_, i) => (
              <View
                key={i}
                style={{
                  width: i === currentIndex ? 24 : 8,
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: i === currentIndex ? colors.primary : colors.gray[300],
                }}
              />
            ))}
          </View>
          <Button
            title={currentIndex === slides.length - 1 ? "Comenzar" : "Siguiente"}
            onPress={handleNext}
            size="lg"
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
