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
        if (! Schema::hasTable('roles')) {
            return;
        }

        $hasLegacyUuidIndex = $this->hasIndex('roles', 'roles_uuid_index');
        $hasUuidUnique = $this->hasIndex('roles', 'roles_uuid_unique');

        if ($hasLegacyUuidIndex && $hasUuidUnique) {
            Schema::table('roles', function (Blueprint $table) {
                $table->dropIndex('roles_uuid_index');
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        if (! Schema::hasTable('roles')) {
            return;
        }

        $hasLegacyUuidIndex = $this->hasIndex('roles', 'roles_uuid_index');

        if (! $hasLegacyUuidIndex) {
            Schema::table('roles', function (Blueprint $table) {
                $table->index('uuid');
            });
        }
    }

    private function hasIndex(string $table, string $index): bool
    {
        return Schema::hasIndex($table, $index);
    }
};
