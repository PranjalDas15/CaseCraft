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

        Schema::create('employee_banking', function (Blueprint $table) {
            $table->id('banking_id');

            $table->string('emp_id', 10)->unique();

            $table->string('bank_name');
            $table->string('branch_name');
            $table->string('account_holder_name');
            $table->string('account_number');
            $table->string('ifsc_code', 11);

            $table->timestamps();

            $table->foreign('emp_id')
                ->references('emp_id')
                ->on('employees')
                ->cascadeOnDelete();
        });

    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('employee_banking');
    }
};
