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
            throw new NotFoundHttpException('Student not found');
        }

        return $student;
    }

    public function findByIdentityNumber(string $identityNumber): Collection
    {
        return $this->repository->findByIdentityNumber($identityNumber);
    }

    public function findByAcademicLevel(int $academicLevel): Collection
    {
        $this->validateAcademicLevel($academicLevel);

        return $this->repository->findByAcademicLevel($academicLevel);
    }

    public function findByProgram(string $program): Collection
    {
        return $this->repository->findByProgram($program);
    }

    public function findByStatus(int $status): Collection
    {
        $this->validateStatus($status);

        return $this->repository->findByStatus($status);
    }

    public function findActive(): Collection
    {
        return $this->repository->findActive();
    }

    public function findGraduated(): Collection
    {
        return $this->repository->findGraduated();
    }

    public function findByMinGpa(float $min): Collection
    {
        if ($min < 0 || $min > 20) {
            throw ValidationException::withMessages([
                'gpa' => ['GPA must be between 0 and 20.'],
            ]);
        }

        return $this->repository->findByMinGpa($min);
    }

    public function findByName(string $name): Collection
    {
        return $this->repository->findByName($name);
    }

    public function findByLastName(string $lastName): Collection
    {
        return $this->repository->findByLastName($lastName);
    }

    public function validateEnrollment(string $studentCode): array
    {
        $student = $this->repository->findByStudentCode($studentCode);

        if (!$student) {
            throw new NotFoundHttpException('Student code not found');
        }

        return [
            'student_code' => $student->student_code,
            'academic_status' => $student->academic_status,
            'valid' => $student->academic_status === Student::STATUS_ACTIVE,
        ];
    }

    public function getStatistics(): array
    {
        $students = $this->repository->findAll();

        $best = $students->sortByDesc('gpa')->first();
        $lowest = $students->sortBy('gpa')->first();

        return [
            'total_students' => $students->count(),

            'active_students' => $students
                ->where('academic_status', Student::STATUS_ACTIVE)
                ->count(),

            'graduated_students' => $students
                ->where('academic_status', Student::STATUS_GRADUATED)
                ->count(),

            'withdrawn_students' => $students
                ->where('academic_status', Student::STATUS_WITHDRAWN)
                ->count(),

            'average_gpa' => round(
                $students->avg('gpa') ?? 0,
                2
            ),

            'highest_gpa' => $best ? [
                'name' => $best->first_name . ' ' . $best->last_name,
                'gpa' => $best->gpa,
            ] : null,

            'lowest_gpa' => $lowest ? [
                'name' => $lowest->first_name . ' ' . $lowest->last_name,
                'gpa' => $lowest->gpa,
            ] : null,

            'students_by_program' => $students
                ->countBy('program')
                ->all(),
        ];
    }

    public function create(array $data): Student
    {
        if ($this->repository->findByStudentCode($data['student_code'])) {
            throw new ConflictHttpException(
                'Student code already registered'
            );
        }

        return $this->repository->create($data);
    }

    public function update(int $id, array $data): Student
    {
        $student = $this->findById($id);

        if (isset($data['student_code'])) {
            $existing = $this->repository
                ->findByStudentCode($data['student_code']);

            if ($existing && $existing->id !== $student->id) {
                throw new ConflictHttpException(
                    'Student code already registered'
                );
            }
        }

        return $this->repository->update($student, $data);
    }

    public function updateAcademicLevel(
        int $id,
        int $academicLevel
    ): Student {
        $this->validateAcademicLevel($academicLevel);

        return $this->repository->update(
            $this->findById($id),
            ['academic_level' => $academicLevel]
        );
    }

    public function updateStatus(int $id, int $status): Student
    {
        $this->validateStatus($status);

        return $this->repository->update(
            $this->findById($id),
            ['academic_status' => $status]
        );
    }

    public function delete(int $id): array
    {
        $student = $this->findById($id);

        $this->repository->delete($student);

        return [
            'message' => 'Student deleted successfully',
            'id' => $id,
        ];
    }

    private function validateAcademicLevel(int $level): void
    {
        if ($level < 1 || $level > 10) {
            throw ValidationException::withMessages([
                'academic_level' => [
                    'Academic level must be between 1 and 10.',
                ],
            ]);
        }
    }

    private function validateStatus(int $status): void
    {
        if (!in_array($status, [
            Student::STATUS_ACTIVE,
            Student::STATUS_GRADUATED,
            Student::STATUS_WITHDRAWN,
        ], true)) {
            throw ValidationException::withMessages([
                'academic_status' => [
                    'Invalid academic status.',
                ],
            ]);
        }
    }
}