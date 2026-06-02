import Icon from "@expo/vector-icons/MaterialCommunityIcons";
import { Redirect } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { Appbar, Avatar, Button, Card, Chip, MD3DarkTheme, Provider as PaperProvider, Searchbar, Text } from "react-native-paper";
import { useApp } from "../context/AppContext";
import { getEstudiantes, getNotasPorEstudiantePeriodo } from "../services/api";

const periodos = [1, 2, 3, 4];
const iconosPeriodo = ["numeric-1-circle", "numeric-2-circle", "numeric-3-circle", "numeric-4-circle"];

export default function App() {
  const { usuario, estudiante, setEstudiante, periodo, setPeriodo } = useApp();
  if (!usuario) return <Redirect href="/login" />;
  const [tab, setTab] = useState("inicio");
  const [estudiantes, setEstudiantes] = useState([]);
  const [notas, setNotas] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [loadingNotas, setLoadingNotas] = useState(false);

  const cargarEstudiantes = useCallback(() => {
    setLoading(true); setError(null);
    getEstudiantes()
      .then((data) => { setEstudiantes(data); setLoading(false); })
      .catch((e) => { setError(e.message); setLoading(false); });
  }, []);

  useEffect(() => { cargarEstudiantes(); }, [cargarEstudiantes]);

  useEffect(() => {
    if (estudiante) {
      setLoadingNotas(true);
      getNotasPorEstudiantePeriodo(estudiante.id, periodo)
        .then(setNotas).catch(() => setNotas([]))
        .finally(() => setLoadingNotas(false));
    }
  }, [estudiante, periodo]);

  const filtrados = estudiantes.filter((e) =>
    e.nombre.toLowerCase().includes(search.toLowerCase())
  );

  const promedio = notas.length
    ? (notas.reduce((s, n) => s + n.nota, 0) / notas.length).toFixed(2)
    : "0.00";

  return (
    <PaperProvider theme={MD3DarkTheme}>
      <Appbar.Header>
        {tab === "calificaciones" && <Appbar.BackAction onPress={() => setTab("inicio")} />}
        <Appbar.Content title={tab === "inicio" ? "Inicio" : "Calificaciones"} titleStyle={{ fontWeight: "bold" }} />
      </Appbar.Header>

      <View style={styles.tabBar}>
        <TouchableOpacity style={[styles.tab, tab === "inicio" && styles.tabActive]} onPress={() => setTab("inicio")}>
          <Icon name="home" size={20} color={tab === "inicio" ? "#fff" : "#888"} />
          <Text style={[styles.tabText, tab === "inicio" && styles.tabTextActive]}>Inicio</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.tab, tab === "calificaciones" && styles.tabActive]} onPress={() => setTab("calificaciones")}>
          <Icon name="book-open-page-variant" size={20} color={tab === "calificaciones" ? "#fff" : "#888"} />
          <Text style={[styles.tabText, tab === "calificaciones" && styles.tabTextActive]}>Calificaciones</Text>
        </TouchableOpacity>
      </View>

      {tab === "inicio" ? (
        !estudiante ? (
          <View style={[styles.container, { flex: 1 }]}>
            <Searchbar placeholder="Buscar estudiante..." value={search} onChangeText={setSearch} style={{ marginBottom: 16 }} />
            {loading && <View style={styles.center}><ActivityIndicator size="large" /><Text style={{ marginTop: 12 }}>Cargando estudiantes...</Text></View>}
            {error && (
              <View style={styles.center}>
                <Icon name="alert-circle-outline" size={48} color="#f44336" />
                <Text style={{ color: "#f44336", marginVertical: 12 }}>Error: {error}</Text>
                <Button mode="contained" onPress={cargarEstudiantes} icon="refresh">Reintentar</Button>
              </View>
            )}
            {!loading && !error && filtrados.length === 0 && (
              <View style={styles.center}>
                <Icon name="account-off" size={48} color="#666" />
                <Text style={{ marginTop: 12 }}>No se encontraron estudiantes</Text>
              </View>
            )}
            {!loading && !error && <ScrollView>{filtrados.map((e) => (
              <TouchableOpacity key={e.id} onPress={() => setEstudiante(e)}>
                <Card style={{ marginBottom: 8 }}>
                  <Card.Content style={{ flexDirection: "row", alignItems: "center" }}>
                    <Avatar.Text size={44} label={e.nombre.split(" ").map((p) => p[0]).join("").slice(0, 2)} style={{ marginRight: 12, backgroundColor: "#3c8dde" }} />
                    <View style={{ flex: 1 }}>
                      <Text variant="titleMedium" style={{ fontWeight: "600" }}>{e.nombre}</Text>
                      <View style={{ flexDirection: "row", alignItems: "center", marginTop: 2 }}>
                        <Icon name="school" size={14} color="#888" />
                        <Text variant="bodySmall" style={{ marginLeft: 4, color: "#888" }}>{e.curso} - {e.jornada}</Text>
                      </View>
                    </View>
                    <Icon name="chevron-right" size={24} color="#555" />
                  </Card.Content>
                </Card>
              </TouchableOpacity>
            ))}</ScrollView>}
          </View>
        ) : (
          <ScrollView style={[styles.container, { flex: 1 }]}>
            <Card style={{ marginBottom: 16 }}>
              <Card.Content>
                <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 8 }}>
                  <Avatar.Icon size={48} icon="account" style={{ backgroundColor: "#3c8dde", marginRight: 12 }} />
                  <View style={{ flex: 1 }}>
                    <Text variant="titleLarge" style={{ fontWeight: "bold" }}>{estudiante.nombre}</Text>
                    <View style={{ flexDirection: "row", alignItems: "center", marginTop: 2 }}>
                      <Icon name="school" size={14} color="#aaa" />
                      <Text variant="bodyMedium" style={{ marginLeft: 4, color: "#aaa" }}>{estudiante.curso} - {estudiante.jornada}</Text>
                    </View>
                  </View>
                </View>
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <Icon name="domain" size={14} color="#888" />
                  <Text variant="bodySmall" style={{ marginLeft: 4, color: "#888" }}>{estudiante.institucion}</Text>
                </View>
              </Card.Content>
            </Card>

            <Text variant="titleSmall" style={{ marginBottom: 8, color: "#aaa" }}>
              <Icon name="calendar-month" size={16} /> Seleccionar periodo
            </Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 16 }}>
              {periodos.map((p) => (
                <Chip
                  key={p}
                  selected={p === periodo}
                  onPress={() => setPeriodo(p)}
                  style={{ marginRight: 8 }}
                  icon={() => <Icon source={iconosPeriodo[p - 1]} size={18} color={p === periodo ? "#fff" : "#888"} />}
                >
                  Periodo {p}
                </Chip>
              ))}
            </ScrollView>

            <Button mode="outlined" icon="account-switch" onPress={() => setEstudiante(null)} style={{ marginTop: 4 }} textColor="#3c8dde">
              Cambiar de estudiante
            </Button>

            <View style={{ alignItems: "center", marginTop: 40, opacity: 0.6 }}>
              <Icon name="book-arrow-right" size={40} color="#666" />
              <Text style={{ textAlign: "center", marginTop: 12, color: "#888" }}>
                Ve a Calificaciones para ver las notas del periodo {periodo}
              </Text>
            </View>
          </ScrollView>
        )
      ) : (
        <ScrollView style={[styles.container, { flex: 1 }]}>
          {!estudiante && (
            <View style={styles.center}>
              <Icon name="account-search" size={48} color="#666" />
              <Text variant="bodyLarge" style={{ marginTop: 12, color: "#aaa" }}>Seleccione un estudiante en Inicio</Text>
            </View>
          )}
          {estudiante && loadingNotas && <View style={styles.center}><ActivityIndicator size="large" /><Text style={{ marginTop: 12 }}>Cargando notas...</Text></View>}
          {estudiante && !loadingNotas && notas.length === 0 && (
            <View style={styles.center}>
              <Icon name="book-remove" size={48} color="#666" />
              <Text style={{ marginTop: 12, color: "#aaa" }}>No hay notas para el periodo {periodo}</Text>
            </View>
          )}
          {estudiante && !loadingNotas && notas.length > 0 && (
            <>
              <Card style={{ marginBottom: 16 }}>
                <Card.Content>
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <Avatar.Icon size={40} icon="book" style={{ backgroundColor: "#3c8dde", marginRight: 12 }} />
                    <View style={{ flex: 1 }}>
                      <Text variant="titleMedium" style={{ fontWeight: "bold" }}>{estudiante.nombre}</Text>
                      <View style={{ flexDirection: "row", alignItems: "center", marginTop: 2 }}>
                        <Icon source={iconosPeriodo[periodo - 1]} size={16} color="#3c8dde" />
                        <Text variant="bodySmall" style={{ marginLeft: 4, color: "#aaa" }}>
                          Periodo {periodo} - {notas.length} asig. - Prom: {promedio}
                        </Text>
                      </View>
                    </View>
                  </View>
                </Card.Content>
              </Card>
              {notas.map((n) => (
                <Card key={n.id} style={{ marginBottom: 8 }}>
                  <Card.Content style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                    <View style={{ flexDirection: "row", alignItems: "center", flex: 1 }}>
                      <Icon name="bookmark-outline" size={20} color="#888" style={{ marginRight: 10 }} />
                      <Text variant="bodyLarge" style={{ fontWeight: "500" }}>{n.asignatura}</Text>
                    </View>
                    <View style={{ flexDirection: "row", alignItems: "center" }}>
                      <Icon source={n.nota >= 3 ? "check-circle" : "close-circle"} size={18} color={n.nota >= 3 ? "#4caf50" : "#f44336"} style={{ marginRight: 6 }} />
                      <Text variant="titleMedium" style={{ fontWeight: "bold", color: n.nota >= 3 ? "#4caf50" : "#f44336" }}>{n.nota.toFixed(1)}</Text>
                    </View>
                  </Card.Content>
                </Card>
              ))}
            </>
          )}
        </ScrollView>
      )}
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  center: { flex: 1, justifyContent: "center", alignItems: "center", paddingVertical: 40 },
  tabBar: { flexDirection: "row", backgroundColor: "#1e1e1e", paddingBottom: 4 },
  tab: { flex: 1, paddingVertical: 8, alignItems: "center", justifyContent: "center" },
  tabActive: { borderBottomWidth: 2, borderBottomColor: "#3c8dde" },
  tabText: { color: "#888", fontSize: 12, fontWeight: "600", marginTop: 2 },
  tabTextActive: { color: "#fff" },
});
