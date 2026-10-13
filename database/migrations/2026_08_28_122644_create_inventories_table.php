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
        Schema::create('inventory', function (Blueprint $table) {
            $table->string('inventory_id', 20)->primary();
            $table->string('product_id', 10)->unique();
            $table->integer('quantity')->default(0);
            $table->integer('reorder_level')->default(0);
            $table->string('created_by', 20);
            $table->timestamps();

            // foreign keys
            $table->foreign('product_id')
                ->references('product_id')
                ->on('products');
            $table->foreign('created_by')
                ->references('user_id')
                ->on('erp_users');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('inventories');
    }
};
