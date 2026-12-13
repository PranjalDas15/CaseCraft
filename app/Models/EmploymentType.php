<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class EmploymentType extends Model
{
    protected $table = 'employment_type';

    public $incrementing = false;

    protected $primaryKey = 'emp_type_id';

    protected $keyType = 'string';

    protected $fillable = [
        'emp_type_id', 'emp_type',
    ];

    public function employments(): HasMany
    {
        return $this->hasMany(
            EmployeeEmployment::class,
            'emp_type_id',
            'emp_type'
        );
    }
}
