<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class PurchaseStatus extends Model
{
    protected $table = 'purchase_status';

    protected $primaryKey = 'status_id';

    public $incrementing = false;

    protected $keyType = 'string';

    public $timestamps = true;

    protected $fillable = [
        'status_id', 'status_name',
    ];

    public function purchaseOrder(): HasMany
    {
        return $this->hasMany(PurchaseOrder::class, 'status_id', 'status_id');
    }
}
