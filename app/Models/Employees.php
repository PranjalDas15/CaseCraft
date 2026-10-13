<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Employees extends Model
{
    protected $table = 'employees';

    protected $primaryKey = 'emp_id';

    public $incrementing = false;

    protected $keyType = 'string';

    public $timestamps = true;

    protected $fillable = ['emp_id', 'first_name', 'last_name', 'date_of_birth', 'email', 'phone', 'job_title_id', 'joining_date', 'emp_status_id'];

    // foreign Key for Jobtitle
    public function jobTitle(): BelongsTo
    {
        return $this->belongsTo(JobTitle::class, 'job_title_id', 'job_title_id');
    }

    // foreign key for Employment Status
    public function empStatus(): BelongsTo
    {
        return $this->belongsTo(EmploymentStatus::class, 'emp_status_id', 'emp_status_id');
    }

    // emp id being used as foreign key in the erpUsers table
    public function erpUsers(): HasMany
    {
        return $this->hasMany(ErpUsers::class, 'emp_id', 'emp_id');
    }

    // emp id being used as foreign key in the Salaries table
    public function empSalaries(): HasMany
    {
        return $this->hasMany(Salaries::class, 'emp_id', 'emp_id');
    }
}
