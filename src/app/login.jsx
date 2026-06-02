import Icon from "@expo/vector-icons/MaterialCommunityIcons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { Button, Card, MD3DarkTheme, Provider as PaperProvider, Text, TextInput, } from "react-native-paper";
import { useApp } from "../context/AppContext";

export default function Login() {
  const { setUsuario } = useApp();
  const router = useRouter();

  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (!user.trim()) {
      setError("Ingrese un usuario");
      return;
    }

    if (!pass.trim()) {
      setError("Ingrese una contraseña");
      return;
    }

    setError("");
    setUsuario(user.trim());
    router.replace("/");
  };

  return (
    <PaperProvider theme={MD3DarkTheme}>
      <View style={styles.container}>
        <Card style={styles.card}>
          <Card.Content>

            <View style={styles.logoContainer}>
              <Icon
                name="school"
                size={80}
                color="#3c8dde"
              />
            </View>

            <Text
              variant="headlineMedium"
              style={styles.title}
            >
              Académico
            </Text>

            <Text
              variant="bodyMedium"
              style={styles.subtitle}
            >
              Inicie sesión para continuar
            </Text>

            <TextInput
              label="Usuario"
              value={user}
              onChangeText={setUser}
              mode="outlined"
              style={styles.input}
              left={<TextInput.Icon icon="account" />}
            />

            <TextInput
              label="Contraseña"
              value={pass}
              onChangeText={setPass}
              mode="outlined"
              secureTextEntry
              style={styles.input}
              left={<TextInput.Icon icon="lock" />}
            />

            {error ? (
              <Text style={styles.error}>
                {error}
              </Text>
            ) : null}

            <Button
              mode="contained"
              onPress={handleLogin}
              style={styles.button}
              buttonColor="#3c8dde"
              icon="login"
            >
              Ingresar
            </Button>

          </Card.Content>
        </Card>
      </View>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#ffffff",
  },

  card: {
    backgroundColor: "#1e293b",
    borderRadius: 20,
    elevation: 8,
  },

  logoContainer: {
    alignItems: "center",
    marginBottom: 10,
  },

  title: {
    textAlign: "center",
    color: "#ffffff",
    fontWeight: "bold",
  },

  subtitle: {
    textAlign: "center",
    color: "#94a3b8",
    marginBottom: 30,
  },

  input: {
    marginBottom: 16,
    backgroundColor: "#1e293b",
  },

  error: {
    color: "#ef4444",
    textAlign: "center",
    marginBottom: 10,
  },

  button: {
    marginTop: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
});