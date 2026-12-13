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

    protected $fillable = [
        'increment_id',
        'salary_id',
        'revision_type',

        'previous_job_title_id',
        'new_job_title_id',

        'previous_bs_id',
        'new_bs_id',

        'previous_ctc',
        'previous_epf',
        'previous_insurance',
        'previous_final_salary',

        'new_ctc',
        'new_epf',
        'new_insurance',
        'new_final_salary',

        'increment_amount',
        'increment_perc',
        'misc_amount',

        'effective_from',
        'remark',
    ];

    protected $casts = [
        'previous_ctc' => 'decimal:2',
        'previous_epf' => 'decimal:2',
        'previous_insurance' => 'decimal:2',
        'previous_final_salary' => 'decimal:2',

        'new_ctc' => 'decimal:2',
        'new_epf' => 'decimal:2',
        'new_insurance' => 'decimal:2',
        'new_final_salary' => 'decimal:2',

        'increment_amount' => 'decimal:2',
        'increment_perc' => 'decimal:2',
        'misc_amount' => 'decimal:2',

        'effective_from' => 'date',
    ];

    public function salary(): BelongsTo
    {
        return $this->belongsTo(
            Salaries::class,
            'salary_id',
            'salary_id'
        );
    }

    public function previousJobTitle(): BelongsTo
    {
        return $this->belongsTo(
            JobTitle::class,
            'previous_job_title_id',
            'job_title_id'
        );
    }

    public function newJobTitle(): BelongsTo
    {
        return $this->belongsTo(
            JobTitle::class,
            'new_job_title_id',
            'job_title_id'
        );
    }
}
