<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class JobTitle extends Model
{
    protected $table = 'job_titles';

    protected $primaryKey = 'job_title_id';

    public $incrementing = false;

    protected $keyType = 'string';

    public $timestamps = true;

    protected $fillable = [
        'job_title_id', 'dept_id', 'job_title', 'reporting_manager', 'job_desc',
    ];

    public function department(): BelongsTo
    {
        return $this->belongsTo(Department::class, 'dept_id', 'dept_id');
    }

    public function baseSalaries(): HasMany
    {
        return $this->hasMany(BaseSalary::class, 'job_title_id', 'job_title_id');
    }

    public function employees(): HasMany
    {
        return $this->hasMany(Employees::class, 'job_title_id', 'job_title_id');
    }
}
