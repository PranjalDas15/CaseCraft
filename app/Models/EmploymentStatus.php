<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class EmploymentStatus extends Model
{
    protected $table = 'employment_statuses';

    protected $primaryKey = 'emp_status_id';

    public $incrementing = false;

    protected $keyType = 'string';

    public $timestamps = true;

    protected $fillable = ['emp_status_id', 'emp_status'];

    public function employees(): HasMany
    {
        return $this->hasMany(Employees::class, 'emp_status_id', 'emp_status_id');
    }

    public function statusHistories()
    {
        return $this->hasMany(
            EmployeeStatusHistory::class,
            'emp_status_id',
            'emp_status_id'
        );
    }
}
