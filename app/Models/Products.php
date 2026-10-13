<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Products extends Model
{
    protected $table = 'products';

    protected $primaryKey = 'product_id';

    public $incrementing = false;

    protected $keyType = 'string';

    public $timestamps = true;

    protected $fillable = [
        'product_id',
        'product_name',
        'product_desc',
        'color',
        'material_id',
        'phone_id',
        'cost_price',
        'mrp',
        'selling_price',
        'discount_perc',
    ];

    // has Many

    public function cartItems(): HasMany
    {
        return $this->hasMany(CartItems::class, 'product_id', 'product_id');
    }

    public function inventory(): HasMany
    {
        return $this->hasMany(Inventory::class, 'product_id', 'product_id');
    }

    public function inventoryTransactions(): HasMany
    {
        return $this->hasMany(InventoryTransactions::class, 'product_id', 'product_id');
    }

    public function orderItems(): HasMany
    {
        return $this->hasMany(OrderItems::class, 'product_id', 'product_id');
    }

    public function purchaseOrderItems(): HasMany
    {
        return $this->hasMany(PurchaseOrderItems::class, 'product_id', 'product_id');
    }

    public function wishlistItems(): HasMany
    {
        return $this->hasMany(WishlistItems::class, 'product_id', 'product_id');
    }

    // belongs to

    public function material(): BelongsTo
    {
        return $this->belongsTo(Materials::class, 'material_id', 'material_id');
    }

    public function phone(): BelongsTo
    {
        return $this->belongsTo(Phone::class, 'phone_id', 'phone_id');
    }
}
