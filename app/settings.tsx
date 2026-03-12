import React from "react";
import { View, Text, TouchableOpacity, Linking } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import Constants from "expo-constants";
import { colors } from "@/theme";

export default function SettingsScreen() {
  const router = useRouter();
  const version = Constants.expoConfig?.version || "1.0.0";

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.white }} edges={["top"]}>
      <View style={{ flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: 12 }}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={{ fontSize: 18, color: colors.gray[500] }}>←</Text>
        </TouchableOpacity>
        <Text style={{ flex: 1, fontSize: 20, fontWeight: "700", textAlign: "center", marginRight: 18 }}>Configuración</Text>
      </View>

      <View style={{ padding: 16 }}>
        <MenuItem label="Política de privacidad" onPress={() => Linking.openURL("https://tudominio.com/privacy")} />
        <MenuItem label="Términos y condiciones" onPress={() => Linking.openURL("https://tudominio.com/terms")} />
        <MenuItem label="Contáctanos" onPress={() => Linking.openURL("mailto:soporte@tudominio.com")} />
      </View>

      <View style={{ flex: 1 }} />
      <Text style={{ textAlign: "center", padding: 20, fontSize: 13, color: colors.gray[400] }}>
        Versión {version}
      </Text>
    </SafeAreaView>
  );
}

function MenuItem({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <TouchableOpacity onPress={onPress} style={{ paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: colors.gray[100], flexDirection: "row", justifyContent: "space-between" }}>
      <Text style={{ fontSize: 16, color: colors.gray[700] }}>{label}</Text>
      <Text style={{ fontSize: 16, color: colors.gray[300] }}>›</Text>
    </TouchableOpacity>
  );
}
