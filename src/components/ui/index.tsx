import React from "react";
import {
  TouchableOpacity,
  Text,
  TextInput,
  View,
  ActivityIndicator,
  type TouchableOpacityProps,
  type TextInputProps,
  type ViewProps,
} from "react-native";
import { colors } from "@/theme";

// ─── Button ──────────────────────────────────────────────────────────────────

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  icon?: React.ReactNode;
}

export function Button({
  title,
  variant = "primary",
  size = "md",
  loading = false,
  icon,
  disabled,
  style,
  ...props
}: ButtonProps) {
  const variants = {
    primary: { bg: colors.primary, text: colors.white },
    secondary: { bg: colors.accent, text: colors.white },
    outline: { bg: "transparent", text: colors.primary, border: colors.primary },
    ghost: { bg: "transparent", text: colors.primary },
  };

  const sizes = { sm: { py: 8, px: 16, text: 14 }, md: { py: 12, px: 20, text: 16 }, lg: { py: 16, px: 24, text: 18 } };
  const v = variants[variant];
  const s = sizes[size];

  return (
    <TouchableOpacity
      disabled={disabled || loading}
      style={[{
        backgroundColor: v.bg,
        paddingVertical: s.py,
        paddingHorizontal: s.px,
        borderRadius: 12,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        opacity: disabled ? 0.5 : 1,
        borderWidth: variant === "outline" ? 1.5 : 0,
        borderColor: (v as any).border || "transparent",
      }, style]}
      {...props}
    >
      {loading ? (
        <ActivityIndicator size="small" color={v.text} />
      ) : (
        <>
          {icon && <View style={{ marginRight: 8 }}>{icon}</View>}
          <Text style={{ color: v.text, fontSize: s.text, fontWeight: "600" }}>{title}</Text>
        </>
      )}
    </TouchableOpacity>
  );
}

// ─── Input ───────────────────────────────────────────────────────────────────

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

export function Input({ label, error, icon, style, ...props }: InputProps) {
  return (
    <View style={{ marginBottom: 16 }}>
      {label && (
        <Text style={{ fontSize: 14, fontWeight: "500", color: colors.gray[700], marginBottom: 6 }}>
          {label}
        </Text>
      )}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: colors.gray[50],
          borderRadius: 12,
          borderWidth: 1,
          borderColor: error ? colors.error : colors.gray[200],
          paddingHorizontal: 14,
        }}
      >
        {icon && <View style={{ marginRight: 10 }}>{icon}</View>}
        <TextInput
          placeholderTextColor={colors.gray[400]}
          style={[{
            flex: 1,
            paddingVertical: 14,
            fontSize: 16,
            color: colors.gray[800],
          }, style]}
          {...props}
        />
      </View>
      {error && (
        <Text style={{ fontSize: 12, color: colors.error, marginTop: 4 }}>{error}</Text>
      )}
    </View>
  );
}

// ─── Badge ───────────────────────────────────────────────────────────────────

interface BadgeProps {
  text: string;
  color?: string;
  bgColor?: string;
}

export function Badge({ text, color = colors.white, bgColor = colors.accent }: BadgeProps) {
  return (
    <View style={{ backgroundColor: bgColor, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 }}>
      <Text style={{ color, fontSize: 12, fontWeight: "600" }}>{text}</Text>
    </View>
  );
}

// ─── Card ────────────────────────────────────────────────────────────────────

export function Card({ children, style, ...props }: ViewProps) {
  return (
    <View
      style={[{
        backgroundColor: colors.white,
        borderRadius: 14,
        padding: 16,
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
        elevation: 3,
      }, style]}
      {...props}
    >
      {children}
    </View>
  );
}

// ─── Divider ─────────────────────────────────────────────────────────────────

export function Divider({ marginVertical = 12 }: { marginVertical?: number }) {
  return <View style={{ height: 1, backgroundColor: colors.gray[100], marginVertical }} />;
}

// ─── Empty State ─────────────────────────────────────────────────────────────

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  subtitle?: string;
  action?: { title: string; onPress: () => void };
}

export function EmptyState({ icon, title, subtitle, action }: EmptyStateProps) {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center", padding: 40 }}>
      {icon && <View style={{ marginBottom: 16 }}>{icon}</View>}
      <Text style={{ fontSize: 18, fontWeight: "600", color: colors.gray[800], marginBottom: 8, textAlign: "center" }}>
        {title}
      </Text>
      {subtitle && (
        <Text style={{ fontSize: 14, color: colors.gray[500], textAlign: "center", marginBottom: 20 }}>
          {subtitle}
        </Text>
      )}
      {action && <Button title={action.title} onPress={action.onPress} variant="outline" size="sm" />}
    </View>
  );
}

// ─── Loading ─────────────────────────────────────────────────────────────────

export function LoadingScreen() {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: colors.white }}>
      <ActivityIndicator size="large" color={colors.primary} />
    </View>
  );
}

// ─── Price Display ───────────────────────────────────────────────────────────

interface PriceProps {
  price: number;
  originalPrice?: number;
  size?: "sm" | "md" | "lg";
}

export function Price({ price, originalPrice, size = "md" }: PriceProps) {
  const sizes = { sm: 14, md: 18, lg: 24 };
  const fontSize = sizes[size];

  return (
    <View style={{ flexDirection: "row", alignItems: "baseline", gap: 6 }}>
      <Text style={{ fontSize, fontWeight: "700", color: colors.primary }}>${price.toFixed(2)}</Text>
      {originalPrice && originalPrice > price && (
        <Text style={{ fontSize: fontSize - 4, color: colors.gray[400], textDecorationLine: "line-through" }}>
          ${originalPrice.toFixed(2)}
        </Text>
      )}
    </View>
  );
}

// ─── Quantity Selector ───────────────────────────────────────────────────────

interface QuantityProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}

export function QuantitySelector({ value, onChange, min = 1, max = 99 }: QuantityProps) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", borderRadius: 10, borderWidth: 1, borderColor: colors.gray[200] }}>
      <TouchableOpacity
        onPress={() => value > min && onChange(value - 1)}
        style={{ paddingHorizontal: 14, paddingVertical: 8 }}
        disabled={value <= min}
      >
        <Text style={{ fontSize: 18, fontWeight: "600", color: value <= min ? colors.gray[300] : colors.primary }}>−</Text>
      </TouchableOpacity>
      <Text style={{ fontSize: 16, fontWeight: "600", paddingHorizontal: 12, color: colors.gray[800] }}>{value}</Text>
      <TouchableOpacity
        onPress={() => value < max && onChange(value + 1)}
        style={{ paddingHorizontal: 14, paddingVertical: 8 }}
        disabled={value >= max}
      >
        <Text style={{ fontSize: 18, fontWeight: "600", color: value >= max ? colors.gray[300] : colors.primary }}>+</Text>
      </TouchableOpacity>
    </View>
  );
}
