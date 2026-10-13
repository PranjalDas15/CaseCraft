<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Customers extends Model
{
    protected $table = 'customers';

    protected $primaryKey = 'customer_id';

    public $incrementing = false;

    protected $keyType = 'string';

    public $timestamps = true;

    protected $fillable = [
        'customer_id', 'full_name', 'email', 'phone', 'address',
    ];

    public function cart(): HasMany
    {
        return $this->hasMany(Cart::class, 'customer_id', 'customer_id');
    }

    public function wishlist(): HasMany
    {
        return $this->hasMany(Wishlist::class, 'customer_id', 'customer_id');
    }

    public function order(): HasMany
    {
        return $this->hasMany(Orders::class, 'customer_id', 'customer_id');
    }
}
