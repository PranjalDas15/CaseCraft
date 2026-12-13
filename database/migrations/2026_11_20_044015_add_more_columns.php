<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('employees', function (Blueprint $table) {
            $table->string('nationality', 100)->default('Indian')->after('address');

            $table->string('identity_proof_type', 30)->after('nationality');

            $table->string('identity_proof_number', 50)->after('identity_proof_type');

            $table->string('identity_proof_file', 255)->after('identity_proof_number');

            $table->string('pan_number', 10)->after('identity_proof_file');
        });

        DB::table('employees')
            ->whereNotNull('adhaar_number')
            ->update([
                'identity_proof_type' => 'aadhaar',
                'identity_proof_number' => DB::raw('adhaar_number'),
            ]);

        Schema::table('employees', function (Blueprint $table) {
            $table->dropColumn('adhaar_number');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('employees', function (Blueprint $table) {
            $table->string('adhaar_number', 12)
                ->after('address');
        });

        DB::table('employees')
            ->where('identity_proof_type', 'aadhaar')
            ->update([
                'adhaar_number' => DB::raw('identity_proof_number'),
            ]);

        Schema::table('employees', function (Blueprint $table) {
            $table->dropColumn([
                'nationality',
                'identity_proof_type',
                'identity_proof_number',
                'identity_proof_file',
                'pan_number',
            ]);
        });
    }
};
