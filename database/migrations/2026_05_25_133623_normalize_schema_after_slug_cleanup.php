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
        $this->normalizeRolesTable();
        $this->normalizeEventsTable();
        $this->normalizeMinistriesTable();
        $this->dropRedundantUuidIndexes();
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // This migration normalizes legacy local schemas and is intentionally irreversible.
    }

    private function normalizeRolesTable(): void
    {
        if (! Schema::hasTable('roles')) {
            return;
        }

        if (Schema::hasColumn('roles', 'slug')) {
            if ($this->hasIndex('roles', 'roles_slug_unique')) {
                Schema::table('roles', function (Blueprint $table) {
                    $table->dropUnique('roles_slug_unique');
                });
            }

            Schema::table('roles', function (Blueprint $table) {
                $table->dropColumn('slug');
            });
        }

        $hasUuidUnique = $this->hasIndex('roles', 'roles_uuid_unique');
        $hasNameUnique = $this->hasIndex('roles', 'roles_name_unique');
        $hasStatusIndex = $this->hasIndex('roles', 'roles_status_index');

        Schema::table('roles', function (Blueprint $table) use (
            $hasUuidUnique,
            $hasNameUnique,
            $hasStatusIndex
        ) {
            if (! $hasUuidUnique) {
                $table->unique('uuid');
            }

            if (! $hasNameUnique) {
                $table->unique('name');
            }

            if (! $hasStatusIndex) {
                $table->index('status');
            }
        });
    }

    private function normalizeEventsTable(): void
    {
        if (! Schema::hasTable('events')) {
            return;
        }

        $requiredColumns = [
            'uuid',
            'created_by',
            'title',
            'description',
            'location',
            'banner',
            'start_date',
            'end_date',
            'capacity',
            'status',
            'deleted_at',
        ];

        $missingColumns = array_filter(
            $requiredColumns,
            fn (string $column): bool => ! Schema::hasColumn('events', $column)
        );

        if ($missingColumns !== []) {
            $this->rebuildEmptyTable('events', function (Blueprint $table) {
                $table->id();
                $table->uuid('uuid')->unique();
                $table->foreignId('created_by')
                    ->nullable()
                    ->constrained('users')
                    ->nullOnDelete();
                $table->string('title');
                $table->longText('description')->nullable();
                $table->string('location')->nullable();
                $table->string('banner')->nullable();
                $table->dateTime('start_date');
                $table->dateTime('end_date')->nullable();
                $table->integer('capacity')->nullable();
                $table->enum('status', [
                    'upcoming',
                    'ongoing',
                    'finished',
                    'cancelled',
                ])->default('upcoming');
                $table->timestamps();
                $table->softDeletes();
                $table->index('status');
                $table->index('start_date');
            });

            return;
        }

        if (Schema::hasColumn('events', 'slug')) {
            if ($this->hasIndex('events', 'events_slug_unique')) {
                Schema::table('events', function (Blueprint $table) {
                    $table->dropUnique('events_slug_unique');
                });
            }

            Schema::table('events', function (Blueprint $table) {
                $table->dropColumn('slug');
            });
        }
    }

    private function normalizeMinistriesTable(): void
    {
        if (! Schema::hasTable('ministries')) {
            return;
        }

        $requiredColumns = [
            'uuid',
            'leader_id',
            'name',
            'description',
            'image',
            'schedule',
            'status',
            'deleted_at',
        ];

        $missingColumns = array_filter(
            $requiredColumns,
            fn (string $column): bool => ! Schema::hasColumn('ministries', $column)
        );

        if ($missingColumns !== []) {
            $this->rebuildEmptyTable('ministries', function (Blueprint $table) {
                $table->id();
                $table->uuid('uuid')->unique();
                $table->foreignId('leader_id')
                    ->nullable()
                    ->constrained('users')
                    ->nullOnDelete();
                $table->string('name');
                $table->longText('description')->nullable();
                $table->string('image')->nullable();
                $table->string('schedule')->nullable();
                $table->enum('status', [
                    'active',
                    'inactive',
                ])->default('active');
                $table->timestamps();
                $table->softDeletes();
                $table->index('status');
            });
        }
    }

    private function rebuildEmptyTable(string $tableName, \Closure $definition): void
    {
        if (DB::table($tableName)->count() > 0) {
            throw new \RuntimeException("Cannot rebuild non-empty [{$tableName}] table automatically.");
        }

        Schema::drop($tableName);
        Schema::create($tableName, $definition);
    }

    private function dropRedundantUuidIndexes(): void
    {
        foreach ([
            'events',
            'sermons',
            'galleries',
            'ministries',
            'prayer_requests',
            'announcements',
            'gallery_images',
            'contacts',
            'livestreams',
        ] as $tableName) {
            if (! Schema::hasTable($tableName)) {
                continue;
            }

            $uuidIndex = "{$tableName}_uuid_index";
            $uuidUnique = "{$tableName}_uuid_unique";

            if ($this->hasIndex($tableName, $uuidIndex) && $this->hasIndex($tableName, $uuidUnique)) {
                Schema::table($tableName, function (Blueprint $table) use ($uuidIndex) {
                    $table->dropIndex($uuidIndex);
                });
            }
        }
    }

    private function hasIndex(string $table, string $index): bool
    {
        return Schema::hasIndex($table, $index);
    }
};
