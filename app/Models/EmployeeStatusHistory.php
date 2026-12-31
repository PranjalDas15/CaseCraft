<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class EmployeeStatusHistory extends Model
{
    protected $table = 'employee_status_histories';

    protected $primaryKey = 'esh_id';

    public $incrementing = true;

    protected $keyType = 'string';

    public $timestamps = true;

    protected $fillable = [
        'esh_id',
        'emp_id',
        'emp_status_id',
        'effective_from',
        'effective_to',
        'remarks',
    ];

    protected $casts = [
        'effective_from' => 'date',
        'effective_to' => 'date',
    ];

    public function employee(): BelongsTo
    {
        return $this->belongsTo(
            Employees::class,
            'emp_id',
            'emp_id'
        );
    }

    public function empStatus(): BelongsTo
    {
        return $this->belongsTo(
            EmploymentStatus::class,
            'emp_status_id',
            'emp_status_id'
        );
    }
}
