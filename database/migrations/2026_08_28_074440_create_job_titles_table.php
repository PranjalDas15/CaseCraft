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
        Schema::create('job_titles', function (Blueprint $table) {
            $table->string('job_title_id', 10)->primary();
            $table->string('dept_id', 10)->notNull();
            $table->string('job_title', 255)->notNull();
            $table->string('job_desc', 255)->nullable();
            $table->timestamps();

            $table->foreign('dept_id')
                ->references('dept_id')
                ->on('departments');
            $table->unique(['dept_id', 'job_title']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('job_titles');
    }
};
