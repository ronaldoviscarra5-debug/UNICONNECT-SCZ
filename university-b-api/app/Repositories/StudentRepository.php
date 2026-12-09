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

    public function findByDocument(string $documento): Collection
    {
        return Student::where('documento', $documento)
            ->orderBy('id')->get();
    }

    public function findByEnrollment(string $matricula): ?Student
    {
        return Student::where('matricula', $matricula)->first();
    }

    public function findBySemester(int $semestre): Collection
    {
        return Student::where('semestre', $semestre)
            ->orderBy('id')->get();
    }

    public function findByCareer(string $carrera): Collection
    {
        return Student::where('carrera', trim($carrera))
            ->orderBy('id')->get();
    }

    public function findByStatus(string $estado): Collection
    {
        return Student::where('estado', strtoupper(trim($estado)))
            ->orderBy('id')->get();
    }

    public function findActive(): Collection
    {
        return $this->findByStatus('ACTIVO');
    }

    public function findGraduated(): Collection
    {
        return $this->findByStatus('GRADUADO');
    }

    public function findByMinAverage(float $min): Collection
    {
        return Student::where('promedio', '>=', $min)
            ->orderBy('id')->get();
    }

    public function findByName(string $nombre): Collection
    {
        return Student::where('nombres', 'like', '%' . trim($nombre) . '%')
            ->orderBy('id')->get();
    }

    public function findByLastName(string $apellido): Collection
    {
        return Student::where('apellidos', 'like', '%' . trim($apellido) . '%')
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