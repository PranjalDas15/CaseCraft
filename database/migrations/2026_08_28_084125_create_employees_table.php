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
        Schema::create('employees', function (Blueprint $table) {
            $table->string('emp_id', 10)->primary();
            $table->string('first_name', 20);
            $table->string('last_name', 20);
            $table->date('date_of_birth');
            $table->string('email', 255)->unique();
            $table->string('phone', 15);
            $table->string('job_title_id', 10);
            $table->date('joining_date');
            $table->string('emp_status_id', 10);
            $table->timestamps();

            // Foreign Keys
            $table->foreign('job_title_id')
                ->references('job_title_id')
                ->on('job_titles');
            $table->foreign('emp_status_id')
                ->references('emp_status_id')
                ->on('employment_statuses');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('employees');
    }
};
