<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class OrderStatus extends Model
{
    protected $table = 'order_status';

    protected $primaryKey = 'order_status_id';

    public $incrementing = false;

    protected $keyType = 'string';

    public $timestamps = true;

    protected $fillable = [
        'order_status_id', 'order_status',
    ];

    public function order(): HasMany
    {
        return $this->hasMany(Orders::class, 'order_status_id', 'order_status_id');
    }
}
