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
        if (! Schema::hasTable('users')) {
            Schema::create('users', function (Blueprint $table) {
                $table->id();

                // UUID
                $table->uuid('uuid');

                // Role Relationship
                $table->foreignId('role_id')
                    ->nullable();

                // Creator Tracking
                $table->foreignId('created_by')
                    ->nullable();

                // Basic Information
                $table->string('name');
                $table->string('email');

                // Verification
                $table->timestamp('email_verified_at')->nullable();

                // Authentication
                $table->string('password');
                $table->rememberToken();

                // Profile
                $table->string('profile_image')->nullable();

                // Account Status
                $table->enum('status', [
                    'active',
                    'inactive',
                    'banned'
                ])->default('active');

                // Activity Tracking
                $table->timestamp('last_login_at')->nullable();

                // Timestamps
                $table->timestamps();

                // Soft Deletes
                $table->softDeletes();
            });
        }

        if (! Schema::hasTable('password_reset_tokens')) {
            Schema::create('password_reset_tokens', function (Blueprint $table) {
                $table->string('email')->primary();
                $table->string('token');
                $table->timestamp('created_at')->nullable();
            });
        }

        if (! Schema::hasTable('sessions')) {
            Schema::create('sessions', function (Blueprint $table) {
                $table->string('id')->primary();

                $table->foreignId('user_id')
                    ->nullable()
                    ->index()
                    ->constrained()
                    ->nullOnDelete();

                $table->string('ip_address', 45)->nullable();
                $table->text('user_agent')->nullable();

                $table->longText('payload');

                $table->integer('last_activity')->index();
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('sessions');
        Schema::dropIfExists('password_reset_tokens');
        Schema::dropIfExists('users');
    }
};
