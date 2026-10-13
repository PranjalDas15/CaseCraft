<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Phone extends Model
{
    protected $table = 'phones';

    protected $primaryKey = 'phone_id';

    public $incrementing = false;

    protected $keyType = 'string';

    public $timestamps = true;

    protected $fillable = [
        'phone_id',
        'phone_brand',
        'model_name',
    ];

    public function products(): HasMany
    {
        return $this->hasMany(Products::class, 'phone_id', 'phone_id');
    }
}
