<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Role extends Model
{
    protected $table = 'roles';

    protected $primaryKey = 'role_id';

    public $incrementing = false;

    protected $keyType = 'string';

    public $timestamps = true;

    protected $fillable = [
        'role_id', 'role_name', 'role_desc',
    ];

    public function erpUsers(): HasMany
    {
        return $this->hasMany(ErpUsers::class, 'role_id', 'role_id');
    }
}
