
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('employee_status_histories', function (Blueprint $table) {
            $table->string('esh_id')->primary();

            $table->string('emp_id');
            $table->string('emp_status_id');

            $table->date('effective_from');
            $table->date('effective_to')->nullable();

            $table->text('remarks')->nullable();

            $table->timestamps();

            $table->foreign('emp_id')
                ->references('emp_id')
                ->on('employees')
                ->cascadeOnDelete();

            $table->foreign('emp_status_id')
                ->references('emp_status_id')
                ->on('employment_statuses');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('employee_status_histories');
    }
};
