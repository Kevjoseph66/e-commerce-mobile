import React, { useState } from "react";
import { View, Text, TouchableOpacity, Alert } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import auth from "@react-native-firebase/auth";
import { Button, Input } from "@/components/ui";
import { colors } from "@/theme";

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleReset = async () => {
    if (!email) return Alert.alert("Error", "Ingresa tu email");
    setLoading(true);
    try {
      await auth().sendPasswordResetEmail(email);
      setSent(true);
    } catch {
      Alert.alert("Error", "No pudimos enviar el email. Verifica que sea correcto.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.white }}>
      <View style={{ flex: 1, padding: 24, justifyContent: "center" }}>
        <TouchableOpacity onPress={() => router.back()} style={{ marginBottom: 20 }}>
          <Text style={{ fontSize: 16, color: colors.gray[500] }}>← Volver</Text>
        </TouchableOpacity>

        <Text style={{ fontSize: 28, fontWeight: "700", color: colors.primary, marginBottom: 8 }}>Recuperar contraseña</Text>

        {sent ? (
          <View>
            <Text style={{ fontSize: 16, color: colors.gray[600], lineHeight: 24, marginBottom: 24 }}>
              Enviamos un enlace de recuperación a {email}. Revisa tu bandeja de entrada.
            </Text>
            <Button title="Volver al login" onPress={() => router.back()} />
          </View>
        ) : (
          <View>
            <Text style={{ fontSize: 16, color: colors.gray[500], marginBottom: 32 }}>
              Te enviaremos un enlace para restablecer tu contraseña
            </Text>
            <Input label="Email" placeholder="tu@email.com" keyboardType="email-address" autoCapitalize="none" value={email} onChangeText={setEmail} />
            <Button title="Enviar enlace" onPress={handleReset} loading={loading} style={{ marginTop: 8 }} />
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}
