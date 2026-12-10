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
            'student_code' => 'sometimes|required|string|max:30',
            'identity_number' => 'sometimes|required|string|max:30',
            'first_name' => 'sometimes|required|string|max:100',
            'last_name' => 'sometimes|required|string|max:100',
            'program' => 'sometimes|required|string|max:150',
            'academic_level' => 'sometimes|required|integer|min:1|max:10',
            'gpa' => 'sometimes|required|numeric|min:0|max:20',
            'academic_status' => 'sometimes|required|integer|in:1,2,3',
        ];
    }
}