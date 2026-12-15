from sqlalchemy import String, Integer, Float, CheckConstraint
from sqlalchemy.orm import Mapped, mapped_column

from app.database import Base


class Student(Base):
    __tablename__ = "students"

    __table_args__ = (
        CheckConstraint("grade >= 0 AND grade <= 10"),
        CheckConstraint("year_of_study >= 1 AND year_of_study <= 5"),
        CheckConstraint(
            "condition IN ('ENROLLED', 'COMPLETED', 'WITHDRAWN')"
        ),
    )

    id: Mapped[int] = mapped_column(
        Integer, primary_key=True, autoincrement=True
    )

    registration_code: Mapped[str] = mapped_column(
        String(30), unique=True, nullable=False
    )

    national_id: Mapped[str] = mapped_column(
        String(20), nullable=False
    )

    full_name: Mapped[str] = mapped_column(
        String(150), nullable=False
    )

    degree: Mapped[str] = mapped_column(
        String(100), nullable=False
    )

    year_of_study: Mapped[int] = mapped_column(
        Integer, nullable=False
    )

    grade: Mapped[float] = mapped_column(
        Float, nullable=False
    )

    condition: Mapped[str] = mapped_column(
        String(20), nullable=False, default="ENROLLED"
    )
