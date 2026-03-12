import React, { useState } from "react";
import { View, Text, TouchableOpacity, Alert, KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import auth from "@react-native-firebase/auth";
import { Button, Input } from "@/components/ui";
import { colors } from "@/theme";

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) return Alert.alert("Error", "Completa todos los campos");

    setLoading(true);
    try {
      await auth().signInWithEmailAndPassword(email, password);
      router.replace("/(tabs)/");
    } catch (error: any) {
      const messages: Record<string, string> = {
        "auth/user-not-found": "No existe una cuenta con este email",
        "auth/wrong-password": "Contraseña incorrecta",
        "auth/invalid-email": "Email inválido",
        "auth/too-many-requests": "Demasiados intentos. Intenta más tarde",
      };
      Alert.alert("Error", messages[error.code] || "Error al iniciar sesión");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.white }}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 24, justifyContent: "center" }}>
          {/* Header */}
          <Text style={{ fontSize: 28, fontWeight: "700", color: colors.primary, marginBottom: 8 }}>
            Bienvenido
          </Text>
          <Text style={{ fontSize: 16, color: colors.gray[500], marginBottom: 40 }}>
            Inicia sesión para continuar
          </Text>

          {/* Form */}
          <Input
            label="Email"
            placeholder="tu@email.com"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
          <Input
            label="Contraseña"
            placeholder="••••••••"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity
            onPress={() => router.push("/(auth)/forgot-password")}
            style={{ alignSelf: "flex-end", marginBottom: 24 }}
          >
            <Text style={{ fontSize: 14, color: colors.blue, fontWeight: "500" }}>
              ¿Olvidaste tu contraseña?
            </Text>
          </TouchableOpacity>

          <Button title="Iniciar sesión" onPress={handleLogin} loading={loading} />

          {/* Divider */}
          <View style={{ flexDirection: "row", alignItems: "center", marginVertical: 24 }}>
            <View style={{ flex: 1, height: 1, backgroundColor: colors.gray[200] }} />
            <Text style={{ paddingHorizontal: 16, fontSize: 14, color: colors.gray[400] }}>o</Text>
            <View style={{ flex: 1, height: 1, backgroundColor: colors.gray[200] }} />
          </View>

          {/* Social buttons */}
          <Button title="Continuar con Google" variant="outline" style={{ marginBottom: 12 }} onPress={() => {/* TODO: Google sign in */}} />
          {Platform.OS === "ios" && (
            <Button title="Continuar con Apple" variant="outline" onPress={() => {/* TODO: Apple sign in */}} />
          )}

          {/* Register link */}
          <View style={{ flexDirection: "row", justifyContent: "center", marginTop: 32 }}>
            <Text style={{ fontSize: 14, color: colors.gray[500] }}>¿No tienes cuenta? </Text>
            <TouchableOpacity onPress={() => router.push("/(auth)/register")}>
              <Text style={{ fontSize: 14, fontWeight: "600", color: colors.primary }}>Regístrate</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
