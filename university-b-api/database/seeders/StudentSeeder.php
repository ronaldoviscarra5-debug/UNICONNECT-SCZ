<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Student;

class StudentSeeder extends Seeder
{
    public function run(): void
    {
        $students = [
            [
                'student_code' => 'UB-2026-001',
                'identity_number' => '8888801',
                'first_name' => 'Carlos',
                'last_name' => 'García',
                'program' => 'Ingeniería de Sistemas',
                'academic_level' => 6,
                'gpa' => 17.00,
                'academic_status' => Student::STATUS_ACTIVE,
            ],
            [
                'student_code' => 'UB-2026-002',
                'identity_number' => '8888802',
                'first_name' => 'Valeria',
                'last_name' => 'Fernández',
                'program' => 'Derecho',
                'academic_level' => 4,
                'gpa' => 15.80,
                'academic_status' => Student::STATUS_ACTIVE,
            ],
            [
                'student_code' => 'UB-2026-003',
                'identity_number' => '8888803',
                'first_name' => 'Diego',
                'last_name' => 'Suárez',
                'program' => 'Administración de Empresas',
                'academic_level' => 8,
                'gpa' => 14.40,
                'academic_status' => Student::STATUS_ACTIVE,
            ],
            [
                'student_code' => 'UB-2026-004',
                'identity_number' => '8888804',
                'first_name' => 'Camila',
                'last_name' => 'Martínez',
                'program' => 'Ingeniería de Sistemas',
                'academic_level' => 10,
                'gpa' => 18.80,
                'academic_status' => Student::STATUS_GRADUATED,
            ],
            [
                'student_code' => 'UB-2026-005',
                'identity_number' => '8888805',
                'first_name' => 'Andrés',
                'last_name' => 'Mendoza',
                'program' => 'Ingeniería de Sistemas',
                'academic_level' => 2,
                'gpa' => 13.00,
                'academic_status' => Student::STATUS_WITHDRAWN,
            ],
        ];

        foreach ($students as $student) {
            Student::firstOrCreate(
                ['student_code' => $student['student_code']],
                $student
            );
        }
    }
}