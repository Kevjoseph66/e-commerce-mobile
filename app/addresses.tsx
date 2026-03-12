import React, { useState } from "react";
import { View, Text, FlatList, TouchableOpacity, Alert } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAddresses, useCreateAddress, useDeleteAddress } from "@/hooks";
import { Button, Input, Card, LoadingScreen, EmptyState } from "@/components/ui";
import { colors } from "@/theme";

export default function AddressesScreen() {
  const router = useRouter();
  const { data: addresses, isLoading } = useAddresses();
  const createAddress = useCreateAddress();
  const deleteAddress = useDeleteAddress();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ recipientName: "", addressLine1: "", city: "", state: "", label: "" });

  const handleCreate = async () => {
    if (!form.recipientName || !form.addressLine1 || !form.city || !form.state) {
      return Alert.alert("Error", "Completa los campos requeridos");
    }
    await createAddress.mutateAsync(form);
    setShowForm(false);
    setForm({ recipientName: "", addressLine1: "", city: "", state: "", label: "" });
  };

  const handleDelete = (id: string) => {
    Alert.alert("Eliminar", "¿Eliminar esta dirección?", [
      { text: "Cancelar", style: "cancel" },
      { text: "Eliminar", style: "destructive", onPress: () => deleteAddress.mutate(id) },
    ]);
  };

  if (isLoading) return <LoadingScreen />;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.surface }} edges={["top"]}>
      <View style={{ flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: 12, backgroundColor: colors.white }}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={{ fontSize: 18, color: colors.gray[500] }}>←</Text>
        </TouchableOpacity>
        <Text style={{ flex: 1, fontSize: 20, fontWeight: "700", textAlign: "center", marginRight: 18 }}>Direcciones</Text>
      </View>

      {showForm ? (
        <View style={{ padding: 16 }}>
          <Card>
            <Input label="Etiqueta" placeholder="Casa, Oficina..." value={form.label} onChangeText={(t) => setForm({ ...form, label: t })} />
            <Input label="Nombre del destinatario *" placeholder="Nombre completo" value={form.recipientName} onChangeText={(t) => setForm({ ...form, recipientName: t })} />
            <Input label="Dirección *" placeholder="Calle, número..." value={form.addressLine1} onChangeText={(t) => setForm({ ...form, addressLine1: t })} />
            <Input label="Ciudad *" placeholder="Ciudad" value={form.city} onChangeText={(t) => setForm({ ...form, city: t })} />
            <Input label="Estado *" placeholder="Estado" value={form.state} onChangeText={(t) => setForm({ ...form, state: t })} />
            <View style={{ flexDirection: "row", gap: 12 }}>
              <Button title="Cancelar" variant="outline" style={{ flex: 1 }} onPress={() => setShowForm(false)} />
              <Button title="Guardar" style={{ flex: 1 }} onPress={handleCreate} loading={createAddress.isPending} />
            </View>
          </Card>
        </View>
      ) : (
        <>
          <FlatList
            data={addresses}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
            ListEmptyComponent={<EmptyState title="Sin direcciones" subtitle="Agrega tu primera dirección" />}
            renderItem={({ item }) => (
              <Card style={{ marginBottom: 10, flexDirection: "row", alignItems: "center" }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontWeight: "600" }}>{item.label || item.recipientName}</Text>
                  <Text style={{ fontSize: 13, color: colors.gray[500], marginTop: 2 }}>
                    {item.addressLine1}, {item.city}, {item.state}
                  </Text>
                  {item.isDefault && <Text style={{ fontSize: 12, color: colors.success, marginTop: 4 }}>Principal</Text>}
                </View>
                <TouchableOpacity onPress={() => handleDelete(item.id)} style={{ padding: 8 }}>
                  <Text style={{ color: colors.error }}>Eliminar</Text>
                </TouchableOpacity>
              </Card>
            )}
          />
          <View style={{ padding: 16 }}>
            <Button title="Agregar dirección" onPress={() => setShowForm(true)} />
          </View>
        </>
      )}
    </SafeAreaView>
  );
}
