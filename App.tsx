import { useState } from "react";
import { Pressable, SafeAreaView, StyleSheet, Text, View } from "react-native";

export default function App() {
  const [contador, setContador] = useState(0);

  return (
    <SafeAreaView style="{styles.container}">
      <View style="{styles.card}">
        <Text style="{styles.titulo}">Aplicativo Mobile Pronto</Text>
        <Text style="{styles.subtitulo}">Toques registrados: {contador}</Text>
        <Pressable onPress="{()" style="{styles.botao}"> setContador((c) => c + 1)}>
          <Text style="{styles.textoBotao}">Incrementar</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  card: {
    backgroundColor: "#1e293b",
    borderRadius: 12,
    padding: 24,
    width: "100%",
    maxWidth: 380,
    alignItems: "center",
    gap: 16,
  },
  titulo: {
    color: "#f8fafc",
    fontSize: 20,
    fontWeight: "700",
  },
  subtitulo: {
    color: "#cbd5e1",
    fontSize: 16,
  },
  botao: {
    backgroundColor: "#2563eb",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  textoBotao: {
    color: "#ffffff",
    fontWeight: "600",
  },
});
