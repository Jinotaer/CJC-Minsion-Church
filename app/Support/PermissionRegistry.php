<?php

namespace App\Support;

use Illuminate\Support\Collection;

class PermissionRegistry
{
    public static function groups(): array
    {
        return config('permissions.groups', []);
    }

    public static function definitions(): Collection
    {
        return collect(static::groups())
            ->flatMap(function (array $group) {
                $category = $group['category'] ?? null;

                return collect($group['permissions'] ?? [])
                    ->map(fn (array $permission) => [
                        ...$permission,
                        'category' => $category,
                    ]);
            })
            ->values();
    }

    public static function ids(): array
    {
        return static::definitions()
            ->pluck('id')
            ->filter()
            ->unique()
            ->values()
            ->all();
    }
}
