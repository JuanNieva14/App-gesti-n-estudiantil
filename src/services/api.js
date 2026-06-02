const API_URL = "http://localhost:8000";

async function fetchJson(url) {
  const res = await fetch(url, { mode: "cors" });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export function getEstudiantes() {
  return fetchJson(`${API_URL}/estudiantes/`);
}

export function getNotasPorEstudiantePeriodo(estudianteId, periodo) {
  return fetchJson(`${API_URL}/notas/estudiante/${estudianteId}/periodo/${periodo}`);
}
