<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class EmployeeEmployment extends Model
{
    protected $table = 'employee_employments';

    protected $primaryKey = 'employment_id';

    protected $fillable = [
        'emp_id',
        'job_title_id',
        'reporting_manager',
        'emp_type_id',
        'emp_start_date',
        'emp_end_date',
        'work_location',
        'emp_status_id',
        'leave_start_date',
        'leave_end_date',
        'probation_start_date',
        'probation_end_date',
        'notice_start_date',
        'notice_end_date',
        'suspension_start_date',
        'suspension_end_date',
    ];

    protected function casts(): array
    {
        return [
            'emp_start_date' => 'date',
            'emp_end_date' => 'date',
            'leave_start_date' => 'date',
            'leave_end_date' => 'date',
            'probation_start_date' => 'date',
            'probation_end_date' => 'date',
            'notice_start_date' => 'date',
            'notice_end_date' => 'date',
            'suspension_start_date' => 'date',
            'suspension_end_date' => 'date',
        ];
    }

    public function employee(): BelongsTo
    {
        return $this->belongsTo(Employees::class, 'emp_id', 'emp_id');
    }

    public function jobTitle(): BelongsTo
    {
        return $this->belongsTo(JobTitle::class, 'job_title_id', 'job_title_id');
    }

    public function empStatus(): BelongsTo
    {
        return $this->belongsTo(EmploymentStatus::class, 'emp_status_id', 'emp_status_id');
    }

    public function manager(): BelongsTo
    {
        return $this->belongsTo(Employees::class, 'reporting_manager', 'emp_id');
    }

    public function empType(): BelongsTo
    {
        return $this->belongsTo(
            EmploymentType::class,
            'emp_type_id',
            'emp_type_id'
        );
    }
}
