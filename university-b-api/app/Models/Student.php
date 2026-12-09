<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Student extends Model
{
    protected $table = 'students';

    protected $fillable = [
        'matricula',
        'documento',
        'nombres',
        'apellidos',
        'carrera',
        'semestre',
        'promedio',
        'estado',
    ];

    protected $casts = [
        'semestre' => 'integer',
        'promedio' => 'float',
    ];
}
