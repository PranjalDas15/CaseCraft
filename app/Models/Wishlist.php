<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Wishlist extends Model
{
    protected $table = 'wishlists';

    protected $primaryKey = 'wishlist_id';

    public $incrementing = false;

    protected $keyType = 'string';

    public $timestamps = true;

    protected $fillable = [
        'wishlist_id', 'customer_id',
    ];

    public function customer(): BelongsTo
    {
        return $this->belongsTo(Customers::class, 'customer_id', 'customer_id');
    }

    public function wishlistItems(): HasMany
    {
        return $this->hasMany(WishlistItems::class, 'wishlist_id', 'wishlist_id');
    }
}
