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
        Schema::create('salary_increments', function (Blueprint $table) {
            $table->string('increment_id', 20)->primary();
            $table->string('salary_id', 20);
            $table->decimal('prev_sal', 20, 2)->default(0);
            $table->decimal('increment_perc', 5, 2)->default(0);
            $table->decimal('increment_amount', 20, 2)->default(0);
            $table->decimal('misc_amount', 20, 2)->default(0);
            $table->decimal('final_salary', 20, 2)->default(0);
            $table->date('effective_from');
            $table->string('remark', 255)->nullable();
            $table->timestamps();

            // foreign key
            $table->foreign('salary_id')
                ->references('salary_id')
                ->on('salaries');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('salary_increments');
    }
};
