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

        Schema::create('employee_documents', function (Blueprint $table) {
            $table->id('document_id');

            $table->string('emp_id', 10)->unique();

            $table->string('identification_proof_type');
            $table->string('identification_proof_file');

            $table->string('address_proof_type');
            $table->string('address_proof_file');

            $table->string('pan_number', 10);
            $table->string('pan_card_file');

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
        Schema::dropIfExists('employee_documents');
    }
};
