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
        Schema::create('carts', function (Blueprint $table) {
            $table->string('cart_id', 20)->primary();
            $table->string('customer_id', 20)->unique();
            $table->decimal('total_amount', 20, 0)->default(0);
            $table->timestamps();

            $table->foreign('customer_id')
                ->references('customer_id')
                ->on('customers');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('carts');
    }
};
