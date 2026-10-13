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
        Schema::create('purchase_orders', function (Blueprint $table) {
            $table->string('purchase_id', 10)->primary();
            $table->string('supplier_id', 10);
            $table->string('created_by', 20);
            $table->dateTime('purchase_date');
            $table->string('status_id', 10);
            $table->decimal('total_amount', 20, 2)->default(0);
            $table->timestamps();

            // foreign key
            $table->foreign('supplier_id')
                ->references('supplier_id')
                ->on('suppliers');
            $table->foreign('created_by')
                ->references('user_id')
                ->on('erp_users');
            $table->foreign('status_id')
                ->references('status_id')
                ->on('purchase_status');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('purchase_orders');
    }
};
