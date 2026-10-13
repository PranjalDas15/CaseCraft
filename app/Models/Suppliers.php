<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Suppliers extends Model
{
    protected $table = 'suppliers';

    protected $primaryKey = 'supplier_id';

    public $incrementing = false;

    protected $keyType = 'string';

    public $timestamps = true;

    protected $fillable = [
        'supplier_id', 'supplier_name', 'email', 'phone', 'address', 'is_active',
    ];

    public function purchaseOrder(): HasMany
    {
        return $this->hasMany(PurchaseOrder::class, 'supplier_name', 'supplier_name');
    }
}
