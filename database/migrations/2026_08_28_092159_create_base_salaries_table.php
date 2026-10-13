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
        Schema::create('base_salaries', function (Blueprint $table) {
            $table->string('bs_id', 10)->primary();
            $table->string('job_title_id', 10);
            $table->string('base_salary', 10);
            $table->string('created_by', 20)->default('USID000001');
            $table->timestamps();

            // Foreign Key
            $table->foreign('job_title_id')
                ->references('job_title_id')
                ->on('job_titles');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('base_salaries');
    }
};
