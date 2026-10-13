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
        Schema::create('orders', function (Blueprint $table) {
            $table->string('order_id', 20)->primary();
            $table->string('customer_id', 20);
            $table->dateTime('order_date');
            $table->string('order_status_id', 20);
            $table->decimal('total_amount', 20, 2)->default(0);
            $table->timestamps();

            // foreign key
            $table->foreign('customer_id')
                ->references('customer_id')
                ->on('customers');
            $table->foreign('order_status_id')
                ->references('order_status_id')
                ->on('order_status');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('orders');
    }
};
