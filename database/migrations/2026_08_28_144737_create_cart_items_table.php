<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('cart_items', function (Blueprint $table) {
            $table->string('cart_item_id', 20)->primary();
            $table->string('cart_id', 20);
            $table->string('product_id', 20);
            $table->integer('quantity')->default(0);
            $table->timestamps();

            // foreign keys
            $table->foreign('cart_id')
                ->references('cart_id')
                ->on('carts');
            $table->foreign('product_id')
                ->references('product_id')
                ->on('products');

            $table->unique(['cart_id', 'product_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('cart_items');
    }
};
