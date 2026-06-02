import React, { useEffect, useState, useCallback } from "react";
import { ScrollView, StyleSheet, View, TouchableOpacity, ActivityIndicator } from "react-native";
import { Appbar, Card, Text, Chip, Searchbar, Avatar, Button } from "react-native-paper";
import { getEstudiantes } from "../../services/api";
import { useApp } from "../../context/AppContext";

const periodos = [1, 2, 3, 4];

export default function Inicio() {
  const { estudiante, setEstudiante, periodo, setPeriodo } = useApp();
  const [estudiantes, setEstudiantes] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const cargar = useCallback(() => {
    setLoading(true);
    setError(null);
    getEstudiantes()
      .then((data) => { setEstudiantes(data); setLoading(false); })
      .catch((e) => { setError(e.message); setLoading(false); });
  }, []);

  useEffect(() => { cargar(); }, [cargar]);

  const filtrados = estudiantes.filter((e) =>
    e.nombre.toLowerCase().includes(search.toLowerCase())
  );

  if (!estudiante) {
    return (
      <View style={{ flex: 1 }}>
        <Appbar.Header><Appbar.Content title="Inicio" /></Appbar.Header>
        <View style={[styles.container, { flex: 1 }]}>
          <Searchbar placeholder="Buscar estudiante..." value={search} onChangeText={setSearch} style={{ marginBottom: 16 }} />
          {loading && <View style={styles.center}><ActivityIndicator size="large" /><Text style={{ marginTop: 12 }}>Cargando estudiantes...</Text></View>}
          {error && <View style={styles.center}><Text style={{ color: "#f44336", marginBottom: 12 }}>Error: {error}</Text><Button mode="contained" onPress={cargar}>Reintentar</Button></View>}
          {!loading && !error && filtrados.length === 0 && <View style={styles.center}><Text>No se encontraron estudiantes</Text></View>}
          {!loading && !error && <ScrollView>{filtrados.map((e) => (
            <TouchableOpacity key={e.id} onPress={() => setEstudiante(e)}>
              <Card style={{ marginBottom: 8 }}>
                <Card.Content style={{ flexDirection: "row", alignItems: "center" }}>
                  <Avatar.Text size={40} label={e.nombre.split(" ").map((p) => p[0]).join("").slice(0, 2)} style={{ marginRight: 12 }} />
                  <View style={{ flex: 1 }}>
                    <Text variant="titleMedium">{e.nombre}</Text>
                    <Text variant="bodySmall">{e.curso} - {e.jornada}</Text>
                  </View>
                </Card.Content>
              </Card>
            </TouchableOpacity>
          ))}</ScrollView>}
        </View>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <Appbar.Header>
        <Appbar.Content title="Inicio" />
        <Appbar.Action icon="account-switch" onPress={() => setEstudiante(null)} />
      </Appbar.Header>
      <ScrollView style={[styles.container, { flex: 1 }]}>
        <Card style={styles.card}>
          <Card.Content>
            <Text variant="titleLarge">{estudiante.nombre}</Text>
            <Text variant="bodyMedium">{estudiante.curso} - {estudiante.jornada}</Text>
            <Text variant="bodySmall">{estudiante.institucion}</Text>
          </Card.Content>
        </Card>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chips}>
          {periodos.map((p) => (
            <Chip key={p} selected={p === periodo} onPress={() => setPeriodo(p)} style={styles.chip}>Periodo {p}</Chip>
          ))}
        </ScrollView>
        <Text style={styles.hint}>Ve a Calificaciones para ver las notas del periodo seleccionado</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  center: { flex: 1, justifyContent: "center", alignItems: "center", paddingVertical: 40 },
  card: { marginBottom: 16 },
  chips: { marginBottom: 16 },
  chip: { marginRight: 8 },
  hint: { textAlign: "center", opacity: 0.6, marginTop: 40 },
});
