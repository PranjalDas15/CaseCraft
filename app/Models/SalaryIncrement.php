<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SalaryIncrement extends Model
{
    protected $table = 'salary_increments';

    protected $primaryKey = 'increment_id';

    public $incrementing = false;

    protected $keyType = 'string';

    public $timestamps = true;

    protected $fillable = [
        'increment_id',
        'salary_id',
        'prev_sal',
        'increment_perc',
        'increment_amount',
        'misc_amount',
        'final_salary',
        'effective_from',
        'remark',
    ];

    public function salaries(): BelongsTo
    {
        return $this->belongsTo(Salaries::class, 'salary_id', 'salary_id');
    }
}
