import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import { TextInput, Button, Text, Provider as PaperProvider, MD3DarkTheme } from "react-native-paper";
import { useRouter } from "expo-router";
import { useApp } from "../context/AppContext";

export default function Login() {
  const { setUsuario } = useApp();
  const router = useRouter();
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (!user.trim()) { setError("Ingrese un usuario"); return; }
    if (!pass.trim()) { setError("Ingrese una contrasena"); return; }
    setError("");
    setUsuario(user.trim());
    router.replace("/(tabs)/");
  };

  return (
    <PaperProvider theme={MD3DarkTheme}>
      <View style={styles.container}>
        <Text variant="headlineLarge" style={styles.title}>Academico</Text>
        <Text variant="bodyLarge" style={styles.subtitle}>Inicie sesion para continuar</Text>
        <TextInput label="Usuario" value={user} onChangeText={setUser} mode="outlined" style={styles.input} />
        <TextInput label="Contrasena" value={pass} onChangeText={setPass} mode="outlined" secureTextEntry style={styles.input} />
        {error ? <Text style={{ color: "#f44336", marginBottom: 8 }}>{error}</Text> : null}
        <Button mode="contained" onPress={handleLogin} style={styles.button}>Ingresar</Button>
      </View>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 24 },
  title: { textAlign: "center", marginBottom: 8 },
  subtitle: { textAlign: "center", marginBottom: 32, opacity: 0.7 },
  input: { marginBottom: 16 },
  button: { marginTop: 8, paddingVertical: 6 },
});
