<?php

namespace App\Repositories;

use App\Models\Student;
use Illuminate\Database\Eloquent\Collection;

class StudentRepository implements StudentRepositoryInterface
{
    public function findAll(): Collection
    {
        return Student::orderBy('id')->get();
    }

    public function findById(int $id): ?Student
    {
        return Student::find($id);
    }

    public function findByIdentityNumber(string $identityNumber): Collection
    {
        return Student::where('identity_number', trim($identityNumber))
            ->orderBy('id')->get();
    }

    public function findByStudentCode(string $studentCode): ?Student
    {
        return Student::where('student_code', trim($studentCode))
            ->first();
    }

    public function findByAcademicLevel(int $academicLevel): Collection
    {
        return Student::where('academic_level', $academicLevel)
            ->orderBy('id')->get();
    }

    public function findByProgram(string $program): Collection
    {
        return Student::where('program', trim($program))
            ->orderBy('id')->get();
    }

    public function findByStatus(int $status): Collection
    {
        return Student::where('academic_status', $status)
            ->orderBy('id')->get();
    }

    public function findActive(): Collection
    {
        return $this->findByStatus(Student::STATUS_ACTIVE);
    }

    public function findGraduated(): Collection
    {
        return $this->findByStatus(Student::STATUS_GRADUATED);
    }

    public function findByMinGpa(float $min): Collection
    {
        return Student::where('gpa', '>=', $min)
            ->orderBy('id')->get();
    }

    public function findByName(string $name): Collection
    {
        return Student::where('first_name', 'like', '%' . trim($name) . '%')
            ->orderBy('id')->get();
    }

    public function findByLastName(string $lastName): Collection
    {
        return Student::where('last_name', 'like', '%' . trim($lastName) . '%')
            ->orderBy('id')->get();
    }

    public function create(array $data): Student
    {
        return Student::create($data);
    }

    public function update(Student $student, array $data): Student
    {
        $student->update($data);

        return $student->refresh();
    }

    public function delete(Student $student): bool
    {
        return (bool) $student->delete();
    }
}