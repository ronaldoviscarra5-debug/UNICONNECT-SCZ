from app.database import Base, engine, SessionLocal
from app.repositories.sqlite_student_repository import SQLiteStudentRepository
from app.schemas.student_schema import StudentCreate


students = [
    {
        "registration_code": "UC-2026-001",
        "national_id": "8888801",
        "full_name": "Carlos Mendoza",
        "degree": "Ingeniería de Sistemas",
        "year_of_study": 3,
        "grade": 8.5,
        "condition": "ENROLLED"
    },
    {
        "registration_code": "UC-2026-002",
        "national_id": "8888802",
        "full_name": "Andrea Salazar",
        "degree": "Medicina",
        "year_of_study": 4,
        "grade": 9.2,
        "condition": "ENROLLED"
    },
    {
        "registration_code": "UC-2026-003",
        "national_id": "8888803",
        "full_name": "Miguel Herrera",
        "degree": "Derecho",
        "year_of_study": 2,
        "grade": 7.4,
        "condition": "ENROLLED"
    },
    {
        "registration_code": "UC-2026-004",
        "national_id": "8888804",
        "full_name": "Sofia Vargas",
        "degree": "Ingeniería de Sistemas",
        "year_of_study": 5,
        "grade": 9.6,
        "condition": "COMPLETED"
    },
    {
        "registration_code": "UC-2026-005",
        "national_id": "8888805",
        "full_name": "Daniel Romero",
        "degree": "Administración de Empresas",
        "year_of_study": 1,
        "grade": 6.3,
        "condition": "WITHDRAWN"
    }
]


def seed():
    Base.metadata.create_all(bind=engine)

    with SessionLocal() as db:
        repository = SQLiteStudentRepository(db)

        for data in students:
            student = StudentCreate(**data)

            if repository.find_by_registration(
                student.registration_code
            ) is None:
                repository.create(student)
                print(f"Registrado: {student.full_name}")
            else:
                print(f"Ya existe: {student.registration_code}")

        print(f"Total estudiantes: {len(repository.find_all())}")


if __name__ == "__main__":
    seed()
