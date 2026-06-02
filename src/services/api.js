const API_URL = "http://10.0.2.2:8000";

async function fetchJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export function getEstudiantes() {
  return fetchJson(`${API_URL}/estudiantes/`);
}

export function getEstudiante(id) {
  return fetchJson(`${API_URL}/estudiantes/${id}`);
}

export function getNotas() {
  return fetchJson(`${API_URL}/notas/`);
}

export function getNotasPorEstudiante(estudianteId) {
  return fetchJson(`${API_URL}/notas/estudiante/${estudianteId}`);
}

export function getNotasPorEstudiantePeriodo(estudianteId, periodo) {
  return fetchJson(`${API_URL}/notas/estudiante/${estudianteId}/periodo/${periodo}`);
}
