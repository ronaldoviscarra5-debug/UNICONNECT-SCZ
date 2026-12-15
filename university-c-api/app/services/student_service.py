from app.models.student import Student
from app.schemas.student_schema import StudentCreate
from app.repositories.student_repository import StudentRepository


class StudentNotFoundError(Exception):
    pass


class DuplicateRegistrationError(Exception):
    pass


class StudentService:

    def __init__(self, repository: StudentRepository):
        self.repository = repository

    def find_all(self) -> list[Student]:
        return self.repository.find_all()

    def find_by_id(self, student_id: int) -> Student:
        student = self.repository.find_by_id(student_id)

        if student is None:
            raise StudentNotFoundError("Estudiante no encontrado")

        return student

    def find_by_registration(self, code: str) -> Student:
        student = self.repository.find_by_registration(code)

        if student is None:
            raise StudentNotFoundError("Matricula no encontrada")

        return student

    def create(self, data: StudentCreate) -> Student:
        existing = self.repository.find_by_registration(
            data.registration_code
        )

        if existing is not None:
            raise DuplicateRegistrationError(
                "La matricula ya existe"
            )

        return self.repository.create(data)
