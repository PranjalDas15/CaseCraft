<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Employees extends Model
{
    protected $table = 'employees';

    protected $primaryKey = 'emp_id';

    public $incrementing = false;

    protected $keyType = 'string';

    public $timestamps = true;

    protected $fillable = [
        'emp_id',
        'emp_image',
        'first_name',
        'last_name',
        'gender',
        'date_of_birth',
        'email',
        'phone',
        'marital_status',
        'blood_group',
        'address',
        'zip_code',
        'state',
        'country',
    ];

    // emp id being used as foreign key in the employee_employment table
    public function employment(): HasOne
    {
        return $this->hasOne(EmployeeEmployment::class, 'emp_id', 'emp_id');
    }

    // emp id being used as foreign key in the employee_documents table
    public function documents(): HasOne
    {
        return $this->hasOne(EmployeeDocument::class, 'emp_id', 'emp_id');
    }

    // emp id being used as foreign key in the employee_banking table
    public function banking(): HasOne
    {
        return $this->hasOne(EmployeeBanking::class, 'emp_id', 'emp_id');
    }

    // emp id being used as foreign key in the erpUsers table
    public function erpUsers(): HasMany
    {
        return $this->hasMany(ErpUsers::class, 'emp_id', 'emp_id');
    }

    // emp id being used as foreign key in the Salaries table
    public function empSalaries(): HasOne
    {
        return $this->hasOne(Salaries::class, 'emp_id', 'emp_id');
    }

    public function statusHistories()
    {
        return $this->hasMany(
            EmployeeStatusHistory::class,
            'emp_id',
            'emp_id'
        )->orderByDesc('effective_from');
    }
}
