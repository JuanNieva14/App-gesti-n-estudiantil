import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, View, ActivityIndicator } from "react-native";
import { Appbar, Card, Text } from "react-native-paper";
import { getNotasPorEstudiantePeriodo } from "../../services/api";
import { useApp } from "../../context/AppContext";

export default function Calificaciones() {
  const { estudiante, periodo } = useApp();
  const [notas, setNotas] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (estudiante) {
      setLoading(true);
      getNotasPorEstudiantePeriodo(estudiante.id, periodo)
        .then(setNotas)
        .catch(() => setNotas([]))
        .finally(() => setLoading(false));
    } else {
      setNotas([]);
    }
  }, [estudiante, periodo]);

  const promedio = notas.length
    ? (notas.reduce((s, n) => s + n.nota, 0) / notas.length).toFixed(2)
    : "0.00";

  return (
    <View style={{ flex: 1 }}>
      <Appbar.Header><Appbar.Content title="Calificaciones" /></Appbar.Header>
      <ScrollView style={[styles.container, { flex: 1 }]}>
        {!estudiante && (
          <View style={styles.center}>
            <Text variant="bodyLarge">Seleccione un estudiante en la pestaña Inicio</Text>
          </View>
        )}
        {estudiante && loading && <ActivityIndicator size="large" style={{ marginTop: 40 }} />}
        {estudiante && !loading && notas.length === 0 && (
          <View style={styles.center}><Text>No hay notas para este periodo</Text></View>
        )}
        {estudiante && !loading && notas.length > 0 && (
          <>
            <Card style={styles.summaryCard}>
              <Card.Content>
                <Text variant="titleMedium">{estudiante.nombre}</Text>
                <Text variant="bodySmall">Periodo {periodo} - {notas.length} asignaturas - Promedio: {promedio}</Text>
              </Card.Content>
            </Card>
            {notas.map((n) => (
              <Card key={n.id} style={styles.notaCard}>
                <Card.Content style={styles.notaContent}>
                  <Text variant="bodyLarge">{n.asignatura}</Text>
                  <Text variant="titleMedium" style={{ color: n.nota >= 3 ? "#4caf50" : "#f44336" }}>
                    {n.nota.toFixed(1)}
                  </Text>
                </Card.Content>
              </Card>
            ))}
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  center: { flex: 1, justifyContent: "center", alignItems: "center", paddingVertical: 60 },
  summaryCard: { marginBottom: 16 },
  notaCard: { marginBottom: 8 },
  notaContent: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
});
