<?php

namespace App\Models;

use App\Models\Concerns\HasUuids;
use App\Support\PermissionRegistry;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Role extends Model
{
    use HasUuids, SoftDeletes;

    protected $fillable = [
        'uuid',
        'name',
        'description',
        'status',
        'permissions',
    ];

    protected $casts = [
        'status' => 'string',
        'permissions' => 'array',
    ];

    public function getRouteKeyName(): string
    {
        return 'uuid';
    }

    public function users()
    {
        return $this->hasMany(User::class);
    }

    public function permissionIds(): array
    {
        if ($this->status === 'active' && strtolower($this->name) === 'admin') {
            return PermissionRegistry::ids();
        }

        return collect($this->permissions ?? [])
            ->filter()
            ->unique()
            ->values()
            ->all();
    }

    public function hasPermission(string $permission): bool
    {
        return in_array($permission, $this->permissionIds(), true);
    }
}
