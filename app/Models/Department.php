<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Department extends Model
{
    protected $table = 'departments';

    protected $primaryKey = 'dept_id';

    public $incrementing = false;

    protected $keyType = 'string';

    public $timestamps = true;

    protected $fillable = [
        'dept_id', 'dept_name', 'dept_desc',
    ];

    public function jobTitles(): HasMany
    {
        return $this->hasMany(JobTitle::class, 'dept_id', 'dept_id');
    }
}
