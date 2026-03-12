import React, { useState } from "react";
import { View, Text, TouchableOpacity, Alert, KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import auth from "@react-native-firebase/auth";
import { Button, Input } from "@/components/ui";
import { colors } from "@/theme";

export default function RegisterScreen() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!fullName || !email || !password) return Alert.alert("Error", "Completa todos los campos");
    if (password.length < 6) return Alert.alert("Error", "La contraseña debe tener al menos 6 caracteres");

    setLoading(true);
    try {
      const { user } = await auth().createUserWithEmailAndPassword(email, password);
      await user.updateProfile({ displayName: fullName });
      router.replace("/(tabs)/");
    } catch (error: any) {
      const messages: Record<string, string> = {
        "auth/email-already-in-use": "Este email ya está registrado",
        "auth/invalid-email": "Email inválido",
        "auth/weak-password": "Contraseña muy débil",
      };
      Alert.alert("Error", messages[error.code] || "Error al registrar");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.white }}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 24, justifyContent: "center" }}>
          <TouchableOpacity onPress={() => router.back()} style={{ marginBottom: 20 }}>
            <Text style={{ fontSize: 16, color: colors.gray[500] }}>← Volver</Text>
          </TouchableOpacity>

          <Text style={{ fontSize: 28, fontWeight: "700", color: colors.primary, marginBottom: 8 }}>Crear cuenta</Text>
          <Text style={{ fontSize: 16, color: colors.gray[500], marginBottom: 40 }}>Regístrate para empezar a comprar</Text>

          <Input label="Nombre completo" placeholder="Tu nombre" value={fullName} onChangeText={setFullName} />
          <Input label="Email" placeholder="tu@email.com" keyboardType="email-address" autoCapitalize="none" value={email} onChangeText={setEmail} />
          <Input label="Contraseña" placeholder="Mínimo 6 caracteres" secureTextEntry value={password} onChangeText={setPassword} />

          <Button title="Crear cuenta" onPress={handleRegister} loading={loading} style={{ marginTop: 8 }} />

          <View style={{ flexDirection: "row", justifyContent: "center", marginTop: 32 }}>
            <Text style={{ fontSize: 14, color: colors.gray[500] }}>¿Ya tienes cuenta? </Text>
            <TouchableOpacity onPress={() => router.back()}>
              <Text style={{ fontSize: 14, fontWeight: "600", color: colors.primary }}>Inicia sesión</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
