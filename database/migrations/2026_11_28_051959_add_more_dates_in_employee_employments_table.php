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
        Schema::table('employee_employments', function (Blueprint $table) {
            $table->renameColumn('date_of_joining', 'emp_start_date');
            $table->renameColumn('employment_end_date', 'emp_end_date');
        });
        Schema::table('employee_employments', function (Blueprint $table) {
            $table->date('leave_start_date')
                ->nullable()
                ->after('notice_end_date');
            $table->date('leave_end_date')
                ->nullable()
                ->after('leave_start_date');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('employee_employments', function (Blueprint $table) {
            $table->dropColumn([
                'leave_start_date',
                'leave_end_date',
            ]);
        });

        Schema::table('employee_employments', function (Blueprint $table) {
            $table->renameColumn('emp_start_date', 'date_of_joining');
            $table->renameColumn('emp_end_date', 'employment_end_date');
        });
    }
};
