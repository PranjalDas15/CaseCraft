<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('employee_employments', function (Blueprint $table) {
            $table->renameColumn('contract_end_date', 'employment_end_date');
        });

        Schema::table('employee_employments', function (Blueprint $table) {
            $table->date('notice_start_date')->nullable()->after('employment_end_date');
            $table->date('notice_end_date')->nullable()->after('notice_start_date');
        });
    }

    public function down(): void
    {
        Schema::table('employee_employments', function (Blueprint $table) {
            $table->dropColumn([
                'notice_start_date',
                'notice_end_date',
            ]);

            $table->renameColumn('employment_end_date', 'contract_end_date');
        });
    }
};
