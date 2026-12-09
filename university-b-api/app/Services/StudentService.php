<?php

namespace App\Services;

use App\Models\Student;
use App\Repositories\StudentRepositoryInterface;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;
use Symfony\Component\HttpKernel\Exception\ConflictHttpException;

class StudentService
{
    public function __construct(
        private StudentRepositoryInterface $repository
    ) {}

    public function findAll(): Collection
    {
        return $this->repository->findAll();
    }

    public function findById(int $id): Student
    {
        $student = $this->repository->findById($id);

        if (!$student) {
            throw new NotFoundHttpException(
                'Estudiante no encontrado'
            );
        }

        return $student;
    }

    public function findByDocument(string $documento): Collection
    {
        return $this->repository->findByDocument($documento);
    }

    public function findActive(): Collection
    {
        return $this->repository->findActive();
    }

    public function findGraduated(): Collection
    {
        return $this->repository->findGraduated();
    }

    public function findBySemester(int $semestre): Collection
    {
        if ($semestre < 1 || $semestre > 10) {
            throw ValidationException::withMessages([
                'semestre' => 'El semestre debe estar entre 1 y 10.'
            ]);
        }

        return $this->repository->findBySemester($semestre);
    }

    public function findByCareer(string $carrera): Collection
    {
        return $this->repository->findByCareer($carrera);
    }

    public function findByStatus(string $estado): Collection
    {
        $estado = strtoupper(trim($estado));

        $this->validateStatus($estado);

        return $this->repository->findByStatus($estado);
    }

    public function findByMinAverage(float $min): Collection
    {
        if ($min < 0 || $min > 100) {
            throw ValidationException::withMessages([
                'promedio' => 'El promedio debe estar entre 0 y 100.'
            ]);
        }

        return $this->repository->findByMinAverage($min);
    }

    public function findByName(string $nombre): Collection
    {
        return $this->repository->findByName($nombre);
    }

    public function findByLastName(string $apellido): Collection
    {
        return $this->repository->findByLastName($apellido);
    }

    public function validateEnrollment(string $matricula): array
    {
        $student = $this->repository->findByEnrollment($matricula);

        if (!$student) {
            throw new NotFoundHttpException(
                'Matricula no encontrada'
            );
        }

        return [
            'matricula' => $student->matricula,
            'estado' => $student->estado,
            'valido' => $student->estado === 'ACTIVO',
        ];
    }

    public function getStatistics(): array
    {
        $students = $this->repository->findAll();

        $best = $students->sortByDesc('promedio')->first();
        $worst = $students->sortBy('promedio')->first();

        return [
            'totalEstudiantes' => $students->count(),

            'activos' => $students
                ->where('estado', 'ACTIVO')->count(),

            'graduados' => $students
                ->where('estado', 'GRADUADO')->count(),

            'retirados' => $students
                ->where('estado', 'RETIRADO')->count(),

            'promedioGeneral' => round(
                (float) $students->avg('promedio'),
                2
            ),

            'mejorPromedio' => $best ? [
                'nombre' => $best->nombres . ' ' . $best->apellidos,
                'promedio' => $best->promedio,
            ] : null,

            'menorPromedio' => $worst ? [
                'nombre' => $worst->nombres . ' ' . $worst->apellidos,
                'promedio' => $worst->promedio,
            ] : null,

            'estudiantesPorCarrera' => $students
                ->countBy('carrera')->all(),
        ];
    }

    public function create(array $data): Student
    {
        if ($this->repository->findByEnrollment($data['matricula'])) {
            throw new ConflictHttpException(
                'La matricula ya se encuentra registrada'
            );
        }

        return $this->repository->create($data);
    }

    public function update(int $id, array $data): Student
    {
        $student = $this->findById($id);

        if (isset($data['matricula'])) {
            $existing = $this->repository
                ->findByEnrollment($data['matricula']);

            if ($existing && $existing->id !== $student->id) {
                throw new ConflictHttpException(
                    'La matricula ya se encuentra registrada'
                );
            }
        }

        return $this->repository->update($student, $data);
    }

    public function updateSemester(int $id, int $semestre): Student
    {
        if ($semestre < 1 || $semestre > 10) {
            throw ValidationException::withMessages([
                'semestre' => 'El semestre debe estar entre 1 y 10.'
            ]);
        }

        return $this->update($id, [
            'semestre' => $semestre
        ]);
    }

    public function updateStatus(int $id, string $estado): Student
    {
        $estado = strtoupper(trim($estado));

        $this->validateStatus($estado);

        return $this->update($id, [
            'estado' => $estado
        ]);
    }

    public function delete(int $id): array
    {
        $student = $this->findById($id);

        $this->repository->delete($student);

        return [
            'mensaje' => 'Estudiante eliminado correctamente',
            'id' => $id,
        ];
    }

    private function validateStatus(string $estado): void
    {
        if (!in_array($estado, [
            'ACTIVO',
            'GRADUADO',
            'RETIRADO'
        ], true)) {
            throw ValidationException::withMessages([
                'estado' => 'Estado academico no valido.'
            ]);
        }
    }
}