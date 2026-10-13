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
        Schema::create('products', function (Blueprint $table) {
            $table->string('product_id', 20)->primary();
            $table->string('product_name', 50);
            $table->string('product_desc', 255);
            $table->string('color', 20);
            $table->string('material_id', 10);
            $table->string('phone_id', 10);
            $table->decimal('cost_price', 20, 2)->default(0);
            $table->decimal('mrp', 20, 2)->default(0);
            $table->decimal('selling_price', 20, 2)->default(0);
            $table->decimal('discount_perc', 5, 2)->default(0);
            $table->timestamps();

            // foreign keys
            $table->foreign('material_id')
                ->references('material_id')
                ->on('materials');
            $table->foreign('phone_id')
                ->references('phone_id')
                ->on('phones');
        });

    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
