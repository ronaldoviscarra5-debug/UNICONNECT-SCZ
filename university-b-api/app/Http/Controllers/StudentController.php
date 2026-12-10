<?php

namespace App\Http\Controllers;

use App\Services\StudentService;
use App\Http\Requests\CreateStudentRequest;
use App\Http\Requests\UpdateStudentRequest;
use App\Http\Requests\UpdateStudentSemesterRequest;
use App\Http\Requests\UpdateStudentStatusRequest;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class StudentController extends Controller
{
    public function __construct(
        private StudentService $service
    ) {}

    public function findAll(): JsonResponse
    {
        return response()->json(
            $this->service->findAll()
        );
    }

    public function findById(int $id): JsonResponse
    {
        return response()->json(
            $this->service->findById($id)
        );
    }

    public function findByIdentityNumber(
        string $identityNumber
    ): JsonResponse {
        return response()->json(
            $this->service->findByIdentityNumber($identityNumber)
        );
    }

    public function findByAcademicLevel(
        string $academicLevel
    ): JsonResponse {
        $data = validator(
            ['academic_level' => $academicLevel],
            ['academic_level' => 'required|integer|min:1|max:10']
        )->validate();

        return response()->json(
            $this->service->findByAcademicLevel(
                (int) $data['academic_level']
            )
        );
    }

    public function findByProgram(string $program): JsonResponse
    {
        return response()->json(
            $this->service->findByProgram($program)
        );
    }

    public function findByStatus(string $status): JsonResponse
    {
        $data = validator(
            ['academic_status' => $status],
            ['academic_status' => 'required|integer|in:1,2,3']
        )->validate();

        return response()->json(
            $this->service->findByStatus(
                (int) $data['academic_status']
            )
        );
    }

    public function findActive(): JsonResponse
    {
        return response()->json(
            $this->service->findActive()
        );
    }

    public function findGraduated(): JsonResponse
    {
        return response()->json(
            $this->service->findGraduated()
        );
    }

    public function findByMinGpa(Request $request): JsonResponse
    {
        $data = $request->validate([
            'min' => 'required|numeric|min:0|max:20',
        ]);

        return response()->json(
            $this->service->findByMinGpa((float) $data['min'])
        );
    }

    public function findByName(string $name): JsonResponse
    {
        return response()->json(
            $this->service->findByName($name)
        );
    }

    public function findByLastName(string $lastName): JsonResponse
    {
        return response()->json(
            $this->service->findByLastName($lastName)
        );
    }

    public function validateEnrollment(
        string $studentCode
    ): JsonResponse {
        return response()->json(
            $this->service->validateEnrollment($studentCode)
        );
    }

    public function getStatistics(): JsonResponse
    {
        return response()->json(
            $this->service->getStatistics()
        );
    }

    public function create(
        CreateStudentRequest $request
    ): JsonResponse {
        return response()->json(
            $this->service->create($request->validated()),
            201
        );
    }

    public function update(
        UpdateStudentRequest $request,
        int $id
    ): JsonResponse {
        return response()->json(
            $this->service->update($id, $request->validated())
        );
    }

    public function updateAcademicLevel(
        UpdateStudentSemesterRequest $request,
        int $id
    ): JsonResponse {
        return response()->json(
            $this->service->updateAcademicLevel(
                $id,
                (int) $request->validated('academic_level')
            )
        );
    }

    public function updateStatus(
        UpdateStudentStatusRequest $request,
        int $id
    ): JsonResponse {
        return response()->json(
            $this->service->updateStatus(
                $id,
                (int) $request->validated('academic_status')
            )
        );
    }

    public function delete(int $id): JsonResponse
    {
        return response()->json(
            $this->service->delete($id)
        );
    }
}