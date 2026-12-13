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
        Schema::table('employees', function (Blueprint $table) {
            $table->string('adhaar_number', 12)->after('address');
            $table->string('bank_name', 255)->after('adhaar_number');
            $table->string('account_holder_name', 255)->after('bank_name');
            $table->string('branch_name', 255)->after('account_holder_name');
            $table->string('ifsc_code', 20)->after('branch_name');
            $table->string('account_number', 20)->after('ifsc_code');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('employees', function (Blueprint $table) {
            $table->dropColumn([
                'adhaar_number',
                'bank_name',
                'account_holder_name',
                'branch_name',
                'ifsc_code',
                'account_number',
            ]);
        });
    }
};
