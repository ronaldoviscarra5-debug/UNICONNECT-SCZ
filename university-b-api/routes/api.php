<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\StudentController;

Route::prefix('students')
    ->controller(StudentController::class)
    ->group(function () {

        Route::get('/', 'findAll');
        Route::get('/stats', 'getStatistics');
        Route::get('/active', 'findActive');
        Route::get('/graduated', 'findGraduated');

        Route::get('/identity/{identityNumber}', 'findByIdentityNumber');
        Route::get('/level/{academicLevel}', 'findByAcademicLevel');
        Route::get('/program/{program}', 'findByProgram');
        Route::get('/status/{status}', 'findByStatus');
        Route::get('/by-gpa', 'findByMinGpa');

        Route::get('/name/{name}', 'findByName');
        Route::get('/lastname/{lastName}', 'findByLastName');

        Route::get(
            '/validate-enrollment/{studentCode}',
            'validateEnrollment'
        );

        Route::post('/', 'create');

        Route::get('/{id}', 'findById')
            ->whereNumber('id');

        Route::patch('/{id}', 'update')
            ->whereNumber('id');

        Route::patch('/{id}/level', 'updateAcademicLevel')
            ->whereNumber('id');

        Route::patch('/{id}/status', 'updateStatus')
            ->whereNumber('id');

        Route::delete('/{id}', 'delete')
            ->whereNumber('id');
    });