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
        Schema::create('ministries', function (Blueprint $table) {
            $table->id();

            // UUID
            $table->uuid('uuid')->unique();

            // Ministry Leader Relationship
            $table->foreignId('leader_id')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();

            // Ministry Information
            $table->string('name');

            $table->longText('description')->nullable();

            // Ministry Image
            $table->string('image')->nullable();

            // Ministry Schedule
            $table->string('schedule')->nullable();

            // Status
            $table->enum('status', [
                'active',
                'inactive'
            ])->default('active');

            // Timestamps
            $table->timestamps();

            // Soft Deletes
            $table->softDeletes();

            // Indexes
            $table->index('status');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('ministries');
    }
};
