from fastapi import APIRouter
from database import get_conn

router = APIRouter(prefix="/estudiantes", tags=["Estudiantes"])

@router.get("/")
def listar_estudiantes():
    conn = get_conn()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM estudiantes")
    rows = cursor.fetchall()
    cursor.close()
    conn.close()
    return rows

@router.get("/{id}")
def obtener_estudiante(id: int):
    conn = get_conn()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM estudiantes WHERE id = %s", (id,))
    row = cursor.fetchone()
    cursor.close()
    conn.close()
    return row if row else {"error": "Estudiante no encontrado"}
