<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        DB::table('salaries')
            ->join(
                'base_salaries',
                'salaries.bs_id',
                '=',
                'base_salaries.bs_id'
            )
            ->update([
                'salaries.ctc_amount' => DB::raw('base_salaries.base_salary'),
            ]);
    }

    public function down(): void {}
};
