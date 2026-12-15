from contextlib import asynccontextmanager

from fastapi import FastAPI

from app.database import Base, engine
from app.models.student import Student
from app.controllers.students_controller import router


@asynccontextmanager
async def lifespan(app: FastAPI):
    Base.metadata.create_all(bind=engine)
    yield
    engine.dispose()


app = FastAPI(
    title="Universidad C API",
    description="Servicio academico de Universidad C - UniConnect SCZ",
    version="1.0.0",
    lifespan=lifespan
)


app.include_router(router)


@app.get("/")
def root():
    return {
        "university": "C",
        "service": "University C API",
        "status": "ONLINE",
        "database": "SQLite"
    }
