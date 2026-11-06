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
        Schema::create('erp_users', function (Blueprint $table) {
            $table->string('user_id', 20)->primary();
            $table->string('emp_id', 10);
            $table->string('username', 20);
            $table->string('password', 50);
            $table->string('role_id', 10);
            $table->boolean('is_active')->default(true);
            $table->dateTime('last_login_at')->nullable();
            $table->timestamps();

            // foreign keys
            $table->foreign('emp_id')
                ->references('emp_id')
                ->on('employees');
            $table->foreign('role_id')
                ->references('role_id')
                ->on('roles');

            $table->rememberToken();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('erp_users');
    }
};
