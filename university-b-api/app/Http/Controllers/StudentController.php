<?php

namespace App\Http\Controllers;

use App\Services\StudentService;
use App\Http\Requests\CreateStudentRequest;
use App\Http\Requests\UpdateStudentRequest;
use App\Http\Requests\UpdateStudentSemesterRequest;
use App\Http\Requests\UpdateStudentStatusRequest;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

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

    public function findByDocument(string $documento): JsonResponse
    {
        return response()->json(
            $this->service->findByDocument($documento)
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

    public function findBySemester(string $semestre): JsonResponse
    {
        $data = validator(
            ['semestre' => $semestre],
            ['semestre' => 'required|integer|min:1|max:10']
        )->validate();

        return response()->json(
            $this->service->findBySemester(
                (int) $data['semestre']
            )
        );
    }

    public function findByCareer(string $carrera): JsonResponse
    {
        return response()->json(
            $this->service->findByCareer($carrera)
        );
    }

    public function findByStatus(string $estado): JsonResponse
    {
        return response()->json(
            $this->service->findByStatus($estado)
        );
    }

    public function findByMinAverage(Request $request): JsonResponse
    {
        $data = $request->validate([
            'min' => 'required|numeric|min:0|max:100',
        ]);

        return response()->json(
            $this->service->findByMinAverage(
                (float) $data['min']
            )
        );
    }

    public function findByName(string $nombre): JsonResponse
    {
        return response()->json(
            $this->service->findByName($nombre)
        );
    }

    public function findByLastName(string $apellido): JsonResponse
    {
        return response()->json(
            $this->service->findByLastName($apellido)
        );
    }

    public function validateEnrollment(string $matricula): JsonResponse
    {
        return response()->json(
            $this->service->validateEnrollment($matricula)
        );
    }

    public function getStatistics(): JsonResponse
    {
        return response()->json(
            $this->service->getStatistics()
        );
    }

    public function create(CreateStudentRequest $request): JsonResponse
    {
        $data = $request->validated();

        $data['estado'] = $data['estado'] ?? 'ACTIVO';

        return response()->json(
            $this->service->create($data),
            201
        );
    }

    public function update(UpdateStudentRequest $request, int $id): JsonResponse
    {
        $data = $request->validated();

        return response()->json(
            $this->service->update($id, $data)
        );
    }

    public function updateSemester(
        UpdateStudentSemesterRequest $request,
        int $id
    ): JsonResponse {
        $data = $request->validated();

        return response()->json(
            $this->service->updateSemester(
                $id,
                (int) $data['semestre']
            )
        );
    }

    public function updateStatus(
        UpdateStudentStatusRequest $request,
        int $id
    ): JsonResponse {
        $data = $request->validated();

        return response()->json(
            $this->service->updateStatus(
                $id,
                $data['estado']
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