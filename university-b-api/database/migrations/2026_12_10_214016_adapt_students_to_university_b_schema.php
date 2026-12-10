<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('students', function (Blueprint $table) {
            $table->renameColumn('matricula', 'student_code');
            $table->renameColumn('documento', 'identity_number');
            $table->renameColumn('nombres', 'first_name');
            $table->renameColumn('apellidos', 'last_name');
            $table->renameColumn('carrera', 'program');
            $table->renameColumn('semestre', 'academic_level');
            $table->renameColumn('promedio', 'gpa');

            $table->unsignedTinyInteger('academic_status')
                ->default(1);
        });

        DB::table('students')->update([
            'gpa' => DB::raw('gpa / 5'),
            'academic_status' => DB::raw("
                CASE estado
                    WHEN 'ACTIVO' THEN 1
                    WHEN 'GRADUADO' THEN 2
                    WHEN 'RETIRADO' THEN 3
                END
            "),
        ]);

        Schema::table('students', function (Blueprint $table) {
            $table->dropColumn('estado');
            $table->decimal('gpa', 4, 2)->change();
        });
    }

    public function down(): void
    {
        Schema::table('students', function (Blueprint $table) {
            $table->enum('estado', [
                'ACTIVO',
                'GRADUADO',
                'RETIRADO',
            ])->default('ACTIVO');

            $table->decimal('gpa', 5, 2)->change();
        });

        DB::table('students')->update([
            'gpa' => DB::raw('gpa * 5'),
            'estado' => DB::raw("
                CASE academic_status
                    WHEN 1 THEN 'ACTIVO'
                    WHEN 2 THEN 'GRADUADO'
                    WHEN 3 THEN 'RETIRADO'
                END
            "),
        ]);

        Schema::table('students', function (Blueprint $table) {
            $table->dropColumn('academic_status');

            $table->renameColumn('student_code', 'matricula');
            $table->renameColumn('identity_number', 'documento');
            $table->renameColumn('first_name', 'nombres');
            $table->renameColumn('last_name', 'apellidos');
            $table->renameColumn('program', 'carrera');
            $table->renameColumn('academic_level', 'semestre');
            $table->renameColumn('gpa', 'promedio');
        });
    }
};