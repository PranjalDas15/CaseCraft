<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Salaries extends Model
{
    protected $table = 'salaries';

    protected $primaryKey = 'salary_id';

    public $incrementing = false;

    protected $keyType = 'string';

    public $timestamps = true;

    protected $fillable = [
        'salary_id',
        'emp_id',
        'bs_id',
        'epf_amount',
        'insurance_amount',
        'final_salary',
        'effective_from',
    ];

    public function employee(): BelongsTo
    {
        return $this->belongsTo(Employees::class, 'emp_id', 'emp_id');
    }

    public function baseSalary(): BelongsTo
    {
        return $this->belongsTo(BaseSalary::class, 'bs_id', 'bs_id');
    }
}
