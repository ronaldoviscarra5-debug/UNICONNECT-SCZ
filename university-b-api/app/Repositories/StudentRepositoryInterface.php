<?php

namespace App\Repositories;

use App\Models\Student;
use Illuminate\Database\Eloquent\Collection;

interface StudentRepositoryInterface
{
    public function findAll(): Collection;

    public function findById(int $id): ?Student;

    public function findByIdentityNumber(string $identityNumber): Collection;

    public function findByStudentCode(string $studentCode): ?Student;

    public function findByAcademicLevel(int $academicLevel): Collection;

    public function findByProgram(string $program): Collection;

    public function findByStatus(int $status): Collection;

    public function findActive(): Collection;

    public function findGraduated(): Collection;

    public function findByMinGpa(float $min): Collection;

    public function findByName(string $name): Collection;

    public function findByLastName(string $lastName): Collection;

    public function create(array $data): Student;

    public function update(Student $student, array $data): Student;

    public function delete(Student $student): bool;
}