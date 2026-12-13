<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class EmployeeBanking extends Model
{
    protected $table = 'employee_banking';

    protected $primaryKey = 'banking_id';

    protected $fillable = [
        'emp_id',
        'bank_name',
        'branch_name',
        'account_holder_name',
        'account_number',
        'ifsc_code',
    ];

    public function employee(): BelongsTo
    {
        return $this->belongsTo(Employees::class, 'emp_id', 'emp_id');
    }
}
