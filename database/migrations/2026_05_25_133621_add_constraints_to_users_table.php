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
            return;
        }

        $hasUuidUnique = $this->hasIndex('users', 'users_uuid_unique');
        $hasEmailUnique = $this->hasIndex('users', 'users_email_unique');
        $hasStatusIndex = $this->hasIndex('users', 'users_status_index');
        $hasRoleForeign = $this->hasForeignKey('users', 'users_role_id_foreign');
        $hasCreatedByForeign = $this->hasForeignKey('users', 'users_created_by_foreign');
        $rolesTableExists = Schema::hasTable('roles');

        Schema::table('users', function (Blueprint $table) use (
            $hasUuidUnique,
            $hasEmailUnique,
            $hasStatusIndex,
            $hasRoleForeign,
            $hasCreatedByForeign,
            $rolesTableExists
        ) {
            if (! $hasUuidUnique) {
                $table->unique('uuid');
            }

            if (! $hasEmailUnique) {
                $table->unique('email');
            }

            if (! $hasStatusIndex) {
                $table->index('status');
            }

            if ($rolesTableExists && ! $hasRoleForeign) {
                $table->foreign('role_id')
                    ->references('id')
                    ->on('roles')
                    ->nullOnDelete();
            }

            if (! $hasCreatedByForeign) {
                $table->foreign('created_by')
                    ->references('id')
                    ->on('users')
                    ->nullOnDelete();
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        if (! Schema::hasTable('users')) {
            return;
        }

        $hasUuidUnique = $this->hasIndex('users', 'users_uuid_unique');
        $hasEmailUnique = $this->hasIndex('users', 'users_email_unique');
        $hasStatusIndex = $this->hasIndex('users', 'users_status_index');
        $hasRoleForeign = $this->hasForeignKey('users', 'users_role_id_foreign');
        $hasCreatedByForeign = $this->hasForeignKey('users', 'users_created_by_foreign');

        Schema::table('users', function (Blueprint $table) use (
            $hasUuidUnique,
            $hasEmailUnique,
            $hasStatusIndex,
            $hasRoleForeign,
            $hasCreatedByForeign
        ) {
            if ($hasRoleForeign) {
                $table->dropForeign('users_role_id_foreign');
            }

            if ($hasCreatedByForeign) {
                $table->dropForeign('users_created_by_foreign');
            }

            if ($hasStatusIndex) {
                $table->dropIndex('users_status_index');
            }

            if ($hasEmailUnique) {
                $table->dropUnique('users_email_unique');
            }

            if ($hasUuidUnique) {
                $table->dropUnique('users_uuid_unique');
            }
        });
    }

    private function hasIndex(string $table, string $index): bool
    {
        return Schema::hasIndex($table, $index);
    }

    private function hasForeignKey(string $table, string $constraint): bool
    {
        foreach (Schema::getForeignKeys($table) as $foreignKey) {
            if (($foreignKey['name'] ?? null) === $constraint) {
                return true;
            }
        }

        return false;
    }
};
