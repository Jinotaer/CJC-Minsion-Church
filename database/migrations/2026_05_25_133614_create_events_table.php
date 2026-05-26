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
        Schema::create('events', function (Blueprint $table) {
            $table->id();

            // UUID
            $table->uuid('uuid')->unique();

            // Creator Relationship
            $table->foreignId('created_by')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();

            // Event Information
            $table->string('title');

            $table->longText('description')->nullable();

            $table->string('location')->nullable();

            // Event Banner
            $table->string('banner')->nullable();

            // Event Schedule
            $table->dateTime('start_date');
            $table->dateTime('end_date')->nullable();

            // Capacity
            $table->integer('capacity')->nullable();

            // Status
            $table->enum('status', [
                'upcoming',
                'ongoing',
                'finished',
                'cancelled'
            ])->default('upcoming');

            // Timestamps
            $table->timestamps();

            // Soft Deletes
            $table->softDeletes();

            // Indexes
            $table->index('status');
            $table->index('start_date');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('events');
    }
};
