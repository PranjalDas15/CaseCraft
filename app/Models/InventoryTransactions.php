<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class InventoryTransactions extends Model
{
    protected $table = 'inventory_transactions';

    protected $primaryKey = 'transaction_id';

    public $incrementing = false;

    protected $keyType = 'string';

    public $timestamps = true;

    protected $fillable = [
        'transaction_id', 'product_id', 'trans_type_id', 'quantity', 'created_by',
    ];

    public function product(): BelongsTo
    {
        return $this->belongsTo(Products::class, 'product_id', 'product_id');
    }

    public function transactionType(): BelongsTo
    {
        return $this->belongsTo(TransactionType::class, 'trans_type_id', 'trans_type_id');
    }

    public function erpUser(): BelongsTo
    {
        return $this->belongsTo(ErpUsers::class, 'created_by', 'user_id');
    }
}
