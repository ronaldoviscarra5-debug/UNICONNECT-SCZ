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
            'student_code' => 'required|string|max:30',
            'identity_number' => 'required|string|max:30',
            'first_name' => 'required|string|max:100',
            'last_name' => 'required|string|max:100',
            'program' => 'required|string|max:150',
            'academic_level' => 'required|integer|min:1|max:10',
            'gpa' => 'required|numeric|min:0|max:20',
            'academic_status' => 'sometimes|required|integer|in:1,2,3',
        ];
    }
}