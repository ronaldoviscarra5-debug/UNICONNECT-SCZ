from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.student_schema import StudentCreate, StudentResponse
from app.repositories.sqlite_student_repository import SQLiteStudentRepository
from app.services.student_service import (
    StudentService,
    StudentNotFoundError,
    DuplicateRegistrationError
)


router = APIRouter(
    prefix="/students",
    tags=["Students"]
)


def get_student_service(
    db: Session = Depends(get_db)
) -> StudentService:
    repository = SQLiteStudentRepository(db)
    return StudentService(repository)


@router.get("", response_model=list[StudentResponse])
def find_all(
    service: StudentService = Depends(get_student_service)
):
    return service.find_all()


@router.get("/registration/{code}", response_model=StudentResponse)
def find_by_registration(
    code: str,
    service: StudentService = Depends(get_student_service)
):
    try:
        return service.find_by_registration(code)
    except StudentNotFoundError as error:
        raise HTTPException(
            status_code=404,
            detail=str(error)
        )


@router.get("/{student_id}", response_model=StudentResponse)
def find_by_id(
    student_id: int,
    service: StudentService = Depends(get_student_service)
):
    try:
        return service.find_by_id(student_id)
    except StudentNotFoundError as error:
        raise HTTPException(
            status_code=404,
            detail=str(error)
        )


@router.post("", response_model=StudentResponse, status_code=201)
def create(
    data: StudentCreate,
    service: StudentService = Depends(get_student_service)
):
    try:
        return service.create(data)
    except DuplicateRegistrationError as error:
        raise HTTPException(
            status_code=409,
            detail=str(error)
        )
