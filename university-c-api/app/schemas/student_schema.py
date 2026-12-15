from typing import Literal

from pydantic import BaseModel, ConfigDict, Field


class StudentBase(BaseModel):
    model_config = ConfigDict(
        str_strip_whitespace=True,
        extra="forbid"
    )

    registration_code: str = Field(min_length=1, max_length=30)
    national_id: str = Field(min_length=1, max_length=20)
    full_name: str = Field(min_length=1, max_length=150)
    degree: str = Field(min_length=1, max_length=100)
    year_of_study: int = Field(ge=1, le=5)
    grade: float = Field(ge=0, le=10)

    condition: Literal[
        "ENROLLED",
        "COMPLETED",
        "WITHDRAWN"
    ] = "ENROLLED"


class StudentCreate(StudentBase):
    pass


class StudentResponse(StudentBase):
    model_config = ConfigDict(from_attributes=True)

    id: int
