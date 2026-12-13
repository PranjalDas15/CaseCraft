
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::dropIfExists('salary_increments');

        Schema::create('salary_increments', function (Blueprint $table) {
            $table->string('increment_id')->primary();

            $table->string('salary_id');

            $table->enum('revision_type', [
                'increment',
                'promotion',
            ]);

            $table->string('previous_job_title_id')->nullable();
            $table->string('new_job_title_id')->nullable();

            $table->string('previous_bs_id')->nullable();
            $table->string('new_bs_id')->nullable();

            $table->decimal('previous_ctc', 20, 2);
            $table->decimal('previous_epf', 20, 2);
            $table->decimal('previous_insurance', 20, 2);
            $table->decimal('previous_final_salary', 20, 2);

            $table->decimal('new_ctc', 20, 2);
            $table->decimal('new_epf', 20, 2);
            $table->decimal('new_insurance', 20, 2);
            $table->decimal('new_final_salary', 20, 2);

            $table->decimal('increment_amount', 20, 2)->default(0);
            $table->decimal('increment_perc', 8, 2)->default(0);
            $table->decimal('misc_amount', 20, 2)->default(0);

            $table->date('effective_from');
            $table->text('remark')->nullable();

            $table->timestamps();

            $table->foreign('salary_id')
                ->references('salary_id')
                ->on('salaries')
                ->restrictOnDelete();

            $table->foreign('previous_job_title_id')
                ->references('job_title_id')
                ->on('job_titles')
                ->restrictOnDelete();

            $table->foreign('new_job_title_id')
                ->references('job_title_id')
                ->on('job_titles')
                ->restrictOnDelete();

            $table->foreign('previous_bs_id')
                ->references('bs_id')
                ->on('base_salaries')
                ->restrictOnDelete();

            $table->foreign('new_bs_id')
                ->references('bs_id')
                ->on('base_salaries')
                ->restrictOnDelete();

            $table->index(['salary_id', 'effective_from']);
            $table->index('revision_type');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('salary_increments');

        // Restore the previous table structure.
        Schema::create('salary_increments', function (Blueprint $table) {
            $table->string('increment_id')->primary();
            $table->string('salary_id');
            $table->decimal('prev_sal', 20, 2);
            $table->decimal('increment_perc', 8, 2);
            $table->decimal('increment_amount', 20, 2);
            $table->decimal('misc_amount', 20, 2)->default(0);
            $table->decimal('final_salary', 20, 2);
            $table->date('effective_from');
            $table->string('remark');
            $table->timestamps();
        });
    }
};
