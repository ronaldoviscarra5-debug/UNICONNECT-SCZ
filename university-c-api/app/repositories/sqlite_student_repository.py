from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.student import Student
from app.schemas.student_schema import StudentCreate
from app.repositories.student_repository import StudentRepository


class SQLiteStudentRepository(StudentRepository):

    def __init__(self, db: Session):
        self.db = db

    def find_all(self) -> list[Student]:
        statement = select(Student).order_by(Student.id)
        return list(self.db.scalars(statement).all())

    def find_by_id(self, student_id: int) -> Student | None:
        return self.db.get(Student, student_id)

    def find_by_registration(self, code: str) -> Student | None:
        statement = select(Student).where(
            Student.registration_code == code
        )
        return self.db.scalar(statement)

    def create(self, data: StudentCreate) -> Student:
        student = Student(**data.model_dump())

        self.db.add(student)

        try:
            self.db.commit()
        except Exception:
            self.db.rollback()
            raise

        self.db.refresh(student)

        return student
