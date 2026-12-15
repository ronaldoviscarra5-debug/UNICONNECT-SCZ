from abc import ABC, abstractmethod

from app.models.student import Student
from app.schemas.student_schema import StudentCreate


class StudentRepository(ABC):

    @abstractmethod
    def find_all(self) -> list[Student]:
        pass

    @abstractmethod
    def find_by_id(self, student_id: int) -> Student | None:
        pass

    @abstractmethod
    def find_by_registration(self, code: str) -> Student | None:
        pass

    @abstractmethod
    def create(self, data: StudentCreate) -> Student:
        pass
