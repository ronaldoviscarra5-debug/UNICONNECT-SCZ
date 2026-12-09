<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class CreateStudentRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'matricula' => 'required|string|max:30',
            'documento' => 'required|string|max:30',
            'nombres' => 'required|string|max:100',
            'apellidos' => 'required|string|max:100',
            'carrera' => 'required|string|max:150',
            'semestre' => 'required|integer|min:1|max:10',
            'promedio' => 'required|numeric|min:0|max:100',
            'estado' => 'sometimes|required|in:ACTIVO,GRADUADO,RETIRADO',
        ];
    }
}