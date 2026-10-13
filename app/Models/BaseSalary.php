<?php

namespace App\Models;

use App\Department\JobTitle;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class BaseSalary extends Model
{
    protected $table = 'base_salaries';

    protected $primaryKey = 'bs_id';

    public $incrementing = false;

    protected $keyType = 'string';

    public $timestamps = true;

    protected $fillable = [
        'bs_id', 'job_title_id', 'base_salary', 'created_by',
    ];

    public function jobTitles(): BelongsTo
    {
        return $this->belongsTo(JobTitle::class, 'job_title_id', 'job_title_id');
    }

    public function salaries(): HasMany
    {
        return $this->hasMany(Salaries::class, 'bs_id', 'bs_id');
    }
}
