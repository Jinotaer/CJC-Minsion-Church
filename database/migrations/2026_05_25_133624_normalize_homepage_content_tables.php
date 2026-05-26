<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        $this->normalizeAnnouncementsTable();
        $this->normalizeBibleVersesTable();
    }

    public function down(): void
    {
        // This migration repairs legacy local schemas and is intentionally irreversible.
    }

    private function normalizeAnnouncementsTable(): void
    {
        if (! Schema::hasTable('announcements')) {
            return;
        }

        $requiredColumns = [
            'uuid',
            'created_by',
            'title',
            'content',
            'image',
            'status',
            'is_featured',
            'published_at',
            'deleted_at',
        ];

        $missingColumns = array_filter(
            $requiredColumns,
            fn (string $column): bool => ! Schema::hasColumn('announcements', $column)
        );

        if ($missingColumns === []) {
            return;
        }

        $this->rebuildEmptyTable('announcements', function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid')->unique();
            $table->foreignId('created_by')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();
            $table->string('title');
            $table->longText('content');
            $table->string('image')->nullable();
            $table->enum('status', [
                'draft',
                'published',
                'archived',
            ])->default('draft');
            $table->boolean('is_featured')->default(false);
            $table->timestamp('published_at')->nullable();
            $table->timestamps();
            $table->softDeletes();
            $table->index('status');
            $table->index('published_at');
        });
    }

    private function normalizeBibleVersesTable(): void
    {
        if (! Schema::hasTable('bible_verses')) {
            return;
        }

        $requiredColumns = [
            'uuid',
            'book',
            'chapter',
            'verse',
            'verse_text',
        ];

        $missingColumns = array_filter(
            $requiredColumns,
            fn (string $column): bool => ! Schema::hasColumn('bible_verses', $column)
        );

        if ($missingColumns === []) {
            return;
        }

        $this->rebuildEmptyTable('bible_verses', function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid')->unique();
            $table->string('book');
            $table->integer('chapter');
            $table->integer('verse');
            $table->text('verse_text');
            $table->timestamps();
        });
    }

    private function rebuildEmptyTable(string $tableName, \Closure $definition): void
    {
        if (DB::table($tableName)->count() > 0) {
            throw new RuntimeException("Cannot rebuild non-empty [{$tableName}] table automatically.");
        }

        Schema::drop($tableName);
        Schema::create($tableName, $definition);
    }
};
