<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class ErpUsers extends Model
{
    protected $table = 'erp_users';

    protected $primaryKey = 'user_id';

    public $incrementing = false;

    protected $keyType = 'string';

    public $timestamps = true;

    protected $fillable = [
        'user_id', 'emp_id', 'username', 'password', 'role_id', 'is_active', 'last_login_at',
    ];

    // hasMany

    public function inventory(): HasMany
    {
        return $this->hasMany(Inventory::class, 'created_by', 'user_id');
    }

    public function inventoryTransactions(): HasMany
    {
        return $this->hasMany(InventoryTransactions::class, 'created_by', 'user_id');
    }

    // belongs to

    public function employee(): BelongsTo
    {
        return $this->belongsTo(Employees::class, 'emp_id', 'emp_id');
    }

    public function role(): BelongsTo
    {
        return $this->belongsTo(Role::class, 'role_id', 'role_id');
    }
}
