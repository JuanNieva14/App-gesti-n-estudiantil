from fastapi import APIRouter
from database import get_conn

router = APIRouter(prefix="/notas", tags=["Notas"])

@router.get("/")
def listar_notas():
    conn = get_conn()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("""
        SELECT n.id, n.estudiante_id, e.nombre AS estudiante, n.asignatura, n.periodo, n.nota
        FROM notas n
        JOIN estudiantes e ON n.estudiante_id = e.id
        ORDER BY e.nombre, n.asignatura, n.periodo
    """)
    rows = cursor.fetchall()
    cursor.close()
    conn.close()
    return rows

@router.get("/estudiante/{estudiante_id}")
def notas_por_estudiante(estudiante_id: int):
    conn = get_conn()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("""
        SELECT n.id, e.nombre AS estudiante, n.asignatura, n.periodo, n.nota
        FROM notas n
        JOIN estudiantes e ON n.estudiante_id = e.id
        WHERE n.estudiante_id = %s
        ORDER BY n.asignatura, n.periodo
    """, (estudiante_id,))
    rows = cursor.fetchall()
    cursor.close()
    conn.close()
    return rows

@router.get("/estudiante/{estudiante_id}/periodo/{periodo}")
def notas_por_estudiante_periodo(estudiante_id: int, periodo: int):
    conn = get_conn()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("""
        SELECT n.id, e.nombre AS estudiante, n.asignatura, n.periodo, n.nota
        FROM notas n
        JOIN estudiantes e ON n.estudiante_id = e.id
        WHERE n.estudiante_id = %s AND n.periodo = %s
        ORDER BY n.asignatura
    """, (estudiante_id, periodo))
    rows = cursor.fetchall()
    cursor.close()
    conn.close()
    return rows
