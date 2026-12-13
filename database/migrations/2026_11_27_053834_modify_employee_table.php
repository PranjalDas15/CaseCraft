
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('employees', function (Blueprint $table) {
            // Add personal details
            $table->string('marital_status')->nullable()->after('phone');
            $table->string('blood_group', 5)->nullable()->after('marital_status');

            // Add address details
            $table->string('zip_code', 20)->nullable()->after('address');
            $table->string('state')->nullable()->after('zip_code');
            $table->string('country')->nullable()->after('state');

            // Remove foreign keys
            $table->dropForeign(['job_title_id']);
            $table->dropForeign(['emp_status_id']);

            // Remove columns being moved to other tables
            $table->dropColumn([
                'nationality',
                'identity_proof_type',
                'identity_proof_number',
                'identity_proof_file',
                'pan_number',
                'bank_name',
                'account_holder_name',
                'branch_name',
                'ifsc_code',
                'account_number',
                'job_title_id',
                'joining_date',
                'emp_status_id',
            ]);
        });

    }

    public function down(): void
    {
        Schema::table('employees', function (Blueprint $table) {
            $table->dropColumn([
                'marital_status',
                'blood_group',
                'zip_code',
                'state',
                'country',
            ]);

            // Restore removed columns
            $table->string('nationality')->nullable();
            $table->string('identity_proof_type')->nullable();
            $table->string('identity_proof_number')->nullable();
            $table->string('identity_proof_file')->nullable();
            $table->string('pan_number')->nullable();
            $table->string('bank_name')->nullable();
            $table->string('account_holder_name')->nullable();
            $table->string('branch_name')->nullable();
            $table->string('ifsc_code')->nullable();
            $table->string('account_number')->nullable();
            $table->string('job_title_id')->nullable();
            $table->date('joining_date')->nullable();
            $table->string('emp_status_id')->nullable();
        });
    }
};
