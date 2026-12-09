<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('students', function (Blueprint $table) {
            $table->id();
            $table->string('matricula', 30)->unique();
            $table->string('documento', 30);
            $table->string('nombres', 100);
            $table->string('apellidos', 100);
            $table->string('carrera', 150);
            $table->unsignedTinyInteger('semestre');
            $table->decimal('promedio', 5, 2);

            $table->enum('estado', [
                'ACTIVO',
                'GRADUADO',
                'RETIRADO'
            ])->default('ACTIVO');

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('students');
    }
};
