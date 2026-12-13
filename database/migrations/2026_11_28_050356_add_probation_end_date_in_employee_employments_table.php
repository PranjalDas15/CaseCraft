<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('employee_employments', function (Blueprint $table) {
            $table->date('probation_start_date')
                ->nullable()
                ->after('emp_status_id');

            $table->date('probation_end_date')
                ->nullable()
                ->after('probation_start_date');

            $table->dropColumn('probation_period');
        });
    }

    public function down(): void
    {
        Schema::table('employee_employments', function (Blueprint $table) {
            $table->dropColumn([
                'probation_start_date',
                'probation_end_date',
            ]);

            $table->integer('probation_period')->nullable();
        });
    }
};
