from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routers import estudiantes_router, notas_router

app = FastAPI(title="API Institucion Educativa")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"mensaje": "API Institucion Educativa funcionando"}

app.include_router(estudiantes_router.router)
app.include_router(notas_router.router)
