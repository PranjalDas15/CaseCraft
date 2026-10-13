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
        Schema::create('inventory_transactions', function (Blueprint $table) {
            $table->string('transaction_id', 10)->primary();
            $table->string('product_id', 10);
            $table->string('trans_type_id', 10);
            $table->integer('quantity')->default(0);
            $table->string('created_by', 20);
            $table->timestamps();

            // foreign key
            $table->foreign('product_id')
                ->references('product_id')
                ->on('products');
            $table->foreign('trans_type_id')
                ->references('trans_type_id')
                ->on('transaction_types');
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
        Schema::dropIfExists('inventory_transactions');
    }
};
