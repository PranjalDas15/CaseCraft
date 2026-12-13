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
        Schema::table('salary_increments', function (Blueprint $table) {
            $table->dropColumn('misc_amount');
        });
    }

    public function down(): void
    {
        Schema::table('salary_increments', function (Blueprint $table) {
            $table->decimal('misc_amount', 10, 2)->default(0);
        });
    }
};
