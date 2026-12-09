<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateStudentRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'matricula' => 'sometimes|required|string|max:30',
            'documento' => 'sometimes|required|string|max:30',
            'nombres' => 'sometimes|required|string|max:100',
            'apellidos' => 'sometimes|required|string|max:100',
            'carrera' => 'sometimes|required|string|max:150',
            'semestre' => 'sometimes|required|integer|min:1|max:10',
            'promedio' => 'sometimes|required|numeric|min:0|max:100',
            'estado' => 'sometimes|required|in:ACTIVO,GRADUADO,RETIRADO',
        ];
    }
}