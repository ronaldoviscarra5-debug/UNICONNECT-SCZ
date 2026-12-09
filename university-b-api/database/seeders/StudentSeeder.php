<?php

namespace Database\Seeders;

use App\Models\Student;
use Illuminate\Database\Seeder;

class StudentSeeder extends Seeder
{
    public function run(): void
    {
        $students = [
            [
                'matricula' => 'UB-2026-001',
                'documento' => '8888801',
                'nombres' => 'Carlos',
                'apellidos' => 'García',
                'carrera' => 'Ingeniería de Sistemas',
                'semestre' => 6,
                'promedio' => 85,
                'estado' => 'ACTIVO',
            ],
            [
                'matricula' => 'UB-2026-002',
                'documento' => '8888802',
                'nombres' => 'Valeria',
                'apellidos' => 'Fernández',
                'carrera' => 'Derecho',
                'semestre' => 4,
                'promedio' => 79,
                'estado' => 'ACTIVO',
            ],
            [
                'matricula' => 'UB-2026-003',
                'documento' => '8888803',
                'nombres' => 'Diego',
                'apellidos' => 'Suárez',
                'carrera' => 'Administración de Empresas',
                'semestre' => 8,
                'promedio' => 72,
                'estado' => 'ACTIVO',
            ],
            [
                'matricula' => 'UB-2026-004',
                'documento' => '8888804',
                'nombres' => 'Camila',
                'apellidos' => 'Martínez',
                'carrera' => 'Ingeniería de Sistemas',
                'semestre' => 10,
                'promedio' => 94,
                'estado' => 'GRADUADO',
            ],
            [
                'matricula' => 'UB-2026-005',
                'documento' => '8888805',
                'nombres' => 'Andrés',
                'apellidos' => 'Mendoza',
                'carrera' => 'Ingeniería de Sistemas',
                'semestre' => 2,
                'promedio' => 65,
                'estado' => 'RETIRADO',
            ],
        ];

        foreach ($students as $student) {
            Student::firstOrCreate(
                ['matricula' => $student['matricula']],
                $student
            );
        }
    }
}

