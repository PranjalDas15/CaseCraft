<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Materials extends Model
{
    protected $table = 'materials';

    protected $primaryKey = 'material_id';

    public $incrementing = false;

    protected $keyType = 'string';

    public $timestamps = true;

    protected $fillable = ['material_id', 'material_name'];

    public function phone(): HasMany
    {
        return $this->hasMany(Phone::class, 'material_id', 'material_id');
    }
}
