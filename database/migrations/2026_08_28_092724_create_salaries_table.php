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
        Schema::create('salaries', function (Blueprint $table) {
            $table->string('salary_id', 20)->primary();
            $table->string('emp_id', 10);
            $table->string('bs_id', 10);
            $table->decimal('epf_amount', 20, 2)->default(0);
            $table->decimal('insurance_amount', 20, 2)->default(0);
            $table->decimal('final_salary', 20, 2)->default(0);
            $table->date('effective_from');
            $table->timestamps();

            // foreign key
            $table->foreign('emp_id')
                ->references('emp_id')
                ->on('employees');
            $table->foreign('bs_id')
                ->references('bs_id')
                ->on('base_salaries');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('salaries');
    }
};
