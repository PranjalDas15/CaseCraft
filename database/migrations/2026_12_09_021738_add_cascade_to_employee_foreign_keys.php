<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('employee_employments', function (Blueprint $table) {
            $table->dropForeign(['emp_id']);
            $table->foreign('emp_id')
                ->references('emp_id')
                ->on('employees')
                ->cascadeOnDelete();

            $table->dropForeign(['reporting_manager']);
            $table->foreign('reporting_manager')
                ->references('emp_id')
                ->on('employees')
                ->nullOnDelete();
        });

        Schema::table('employee_documents', function (Blueprint $table) {
            $table->dropForeign(['emp_id']);
            $table->foreign('emp_id')
                ->references('emp_id')
                ->on('employees')
                ->cascadeOnDelete();
        });

        Schema::table('employee_banking', function (Blueprint $table) {
            $table->dropForeign(['emp_id']);
            $table->foreign('emp_id')
                ->references('emp_id')
                ->on('employees')
                ->cascadeOnDelete();
        });

        Schema::table('erp_users', function (Blueprint $table) {
            $table->dropForeign(['emp_id']);
            $table->foreign('emp_id')
                ->references('emp_id')
                ->on('employees')
                ->cascadeOnDelete();
        });

        Schema::table('salaries', function (Blueprint $table) {
            $table->dropForeign(['emp_id']);
            $table->foreign('emp_id')
                ->references('emp_id')
                ->on('employees')
                ->cascadeOnDelete();
        });

        Schema::table('salary_increments', function (Blueprint $table) {
            $table->dropForeign(['salary_id']);
            $table->foreign('salary_id')
                ->references('salary_id')
                ->on('salaries')
                ->cascadeOnDelete();
        });

        Schema::table('employee_status_histories', function (Blueprint $table) {
            $table->dropForeign(['emp_id']);
            $table->foreign('emp_id')
                ->references('emp_id')
                ->on('employees')
                ->cascadeOnDelete();
        });
    }

    public function down(): void
    {
        Schema::table('employee_status_histories', function (Blueprint $table) {
            $table->dropForeign(['emp_id']);
            $table->foreign('emp_id')->references('emp_id')->on('employees');
        });

        Schema::table('salary_increments', function (Blueprint $table) {
            $table->dropForeign(['salary_id']);
            $table->foreign('salary_id')->references('salary_id')->on('salaries');
        });

        Schema::table('salaries', function (Blueprint $table) {
            $table->dropForeign(['emp_id']);
            $table->foreign('emp_id')->references('emp_id')->on('employees');
        });

        Schema::table('erp_users', function (Blueprint $table) {
            $table->dropForeign(['emp_id']);
            $table->foreign('emp_id')->references('emp_id')->on('employees');
        });

        Schema::table('employee_banking', function (Blueprint $table) {
            $table->dropForeign(['emp_id']);
            $table->foreign('emp_id')->references('emp_id')->on('employees');
        });

        Schema::table('employee_documents', function (Blueprint $table) {
            $table->dropForeign(['emp_id']);
            $table->foreign('emp_id')->references('emp_id')->on('employees');
        });

        Schema::table('employee_employments', function (Blueprint $table) {
            $table->dropForeign(['reporting_manager']);
            $table->foreign('reporting_manager')->references('emp_id')->on('employees');

            $table->dropForeign(['emp_id']);
            $table->foreign('emp_id')->references('emp_id')->on('employees');
        });
    }
};
