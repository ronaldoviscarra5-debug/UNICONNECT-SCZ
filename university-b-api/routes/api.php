<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\StudentController;

Route::prefix('students')->controller(StudentController::class)->group(function () {

    // Consultas generales
    Route::get('/', 'findAll');
    Route::get('/stats', 'getStatistics');
    Route::get('/active', 'findActive');
    Route::get('/graduated', 'findGraduated');

    // Busquedas y filtros
    Route::get('/document/{documento}', 'findByDocument');
    Route::get('/semester/{semestre}', 'findBySemester');
    Route::get('/career/{carrera}', 'findByCareer');
    Route::get('/status/{estado}', 'findByStatus');
    Route::get('/by-average', 'findByMinAverage');
    Route::get('/name/{nombre}', 'findByName');
    Route::get('/lastname/{apellido}', 'findByLastName');

    // Validacion de matricula
    Route::get('/validate-enrollment/{matricula}', 'validateEnrollment');

    // Registro de estudiantes
    Route::post('/', 'create');

    // Consulta individual
    Route::get('/{id}', 'findById')->whereNumber('id');

    // Actualizaciones
    Route::patch('/{id}', 'update')->whereNumber('id');
    Route::patch('/{id}/semester', 'updateSemester')->whereNumber('id');
    Route::patch('/{id}/status', 'updateStatus')->whereNumber('id');

    // Eliminacion
    Route::delete('/{id}', 'delete')->whereNumber('id');
});