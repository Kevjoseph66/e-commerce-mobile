import React, { useRef, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  FlatList,
  Dimensions,
} from "react-native";
import { Image } from "expo-image";
import type { Banner, Category } from "@tuempresa/ecommerce-types";
import { colors } from "@/theme";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

// ─── Banner Carousel ─────────────────────────────────────────────────────────

interface BannerCarouselProps {
  banners: Banner[];
  onBannerPress?: (banner: Banner) => void;
}

export function BannerCarousel({ banners, onBannerPress }: BannerCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!banners.length) return null;

  return (
    <View style={{ marginBottom: 20 }}>
      <FlatList
        data={banners}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => {
          const index = Math.round(e.nativeEvent.contentOffset.x / (SCREEN_WIDTH - 32));
          setActiveIndex(index);
        }}
        contentContainerStyle={{ paddingHorizontal: 16 }}
        ItemSeparatorComponent={() => <View style={{ width: 12 }} />}
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => onBannerPress?.(item)}
            style={{
              width: SCREEN_WIDTH - 44,
              height: 160,
              borderRadius: 16,
              overflow: "hidden",
            }}
          >
            <Image
              source={{ uri: item.imageUrlMobile || item.imageUrlWeb }}
              style={{ width: "100%", height: "100%" }}
              contentFit="cover"
              transition={300}
            />
          </TouchableOpacity>
        )}
      />
      {/* Dots */}
      {banners.length > 1 && (
        <View style={{ flexDirection: "row", justifyContent: "center", marginTop: 10, gap: 6 }}>
          {banners.map((_, i) => (
            <View
              key={i}
              style={{
                width: i === activeIndex ? 20 : 6,
                height: 6,
                borderRadius: 3,
                backgroundColor: i === activeIndex ? colors.primary : colors.gray[300],
              }}
            />
          ))}
        </View>
      )}
    </View>
  );
}

// ─── Category Pills ──────────────────────────────────────────────────────────

interface CategoryPillsProps {
  categories: Category[];
  selectedId?: string | null;
  onSelect: (id: string | null) => void;
}

export function CategoryPills({ categories, selectedId, onSelect }: CategoryPillsProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 16, gap: 8, paddingVertical: 4 }}
    >
      {/* "All" pill */}
      <TouchableOpacity
        onPress={() => onSelect(null)}
        style={{
          paddingHorizontal: 16,
          paddingVertical: 8,
          borderRadius: 20,
          backgroundColor: !selectedId ? colors.primary : colors.gray[100],
        }}
      >
        <Text style={{ fontSize: 14, fontWeight: "600", color: !selectedId ? colors.white : colors.gray[600] }}>
          Todos
        </Text>
      </TouchableOpacity>

      {categories.map((cat) => (
        <TouchableOpacity
          key={cat.id}
          onPress={() => onSelect(cat.id)}
          style={{
            paddingHorizontal: 16,
            paddingVertical: 8,
            borderRadius: 20,
            backgroundColor: selectedId === cat.id ? colors.primary : colors.gray[100],
          }}
        >
          <Text
            style={{
              fontSize: 14,
              fontWeight: "600",
              color: selectedId === cat.id ? colors.white : colors.gray[600],
            }}
          >
            {cat.name}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

// ─── Section Header ──────────────────────────────────────────────────────────

interface SectionHeaderProps {
  title: string;
  onSeeAll?: () => void;
}

export function SectionHeader({ title, onSeeAll }: SectionHeaderProps) {
  return (
    <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 16, marginBottom: 12 }}>
      <Text style={{ fontSize: 18, fontWeight: "700", color: colors.gray[800] }}>{title}</Text>
      {onSeeAll && (
        <TouchableOpacity onPress={onSeeAll}>
          <Text style={{ fontSize: 14, fontWeight: "600", color: colors.blue }}>Ver todo</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
