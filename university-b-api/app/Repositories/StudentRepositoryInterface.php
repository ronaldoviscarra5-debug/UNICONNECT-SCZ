<?php

namespace App\Repositories;

use App\Models\Student;
use Illuminate\Database\Eloquent\Collection;

interface StudentRepositoryInterface
{
    public function findAll(): Collection;

    public function findById(int $id): ?Student;

    public function findByDocument(string $documento): Collection;

    public function findByEnrollment(string $matricula): ?Student;

    public function findBySemester(int $semestre): Collection;

    public function findByCareer(string $carrera): Collection;

    public function findByStatus(string $estado): Collection;

    public function findActive(): Collection;

    public function findGraduated(): Collection;

    public function findByMinAverage(float $min): Collection;

    public function findByName(string $nombre): Collection;

    public function findByLastName(string $apellido): Collection;

    public function create(array $data): Student;

    public function update(Student $student, array $data): Student;

    public function delete(Student $student): bool;
}