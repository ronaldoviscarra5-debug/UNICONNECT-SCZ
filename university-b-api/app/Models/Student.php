<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Student extends Model
{
    protected $table = 'students';

    public const STATUS_ACTIVE = 1;
    public const STATUS_GRADUATED = 2;
    public const STATUS_WITHDRAWN = 3;

    protected $fillable = [
        'student_code',
        'identity_number',
        'first_name',
        'last_name',
        'program',
        'academic_level',
        'gpa',
        'academic_status',
    ];

    protected $casts = [
        'academic_level' => 'integer',
        'gpa' => 'float',
        'academic_status' => 'integer',
    ];
}