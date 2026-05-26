<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;

use App\Models\Concerns\HasUuids;
use App\Support\PermissionRegistry;
use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    /** @use HasFactory<UserFactory> */
    use HasFactory, Notifiable, HasUuids, SoftDeletes;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'uuid',
        'role_id',
        'created_by',
        'name',
        'email',
        'password',
        'profile_image',
        'status',
        'last_login_at',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * The attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'last_login_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    /**
     * Use UUID for route model binding
     */
    public function getRouteKeyName(): string
    {
        return 'uuid';
    }

    /**
     * Role Relationship
     */
    public function role()
    {
        return $this->belongsTo(Role::class);
    }

    /**
     * Creator Relationship
     */
    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    /**
     * Users created by this admin
     */
    public function createdUsers()
    {
        return $this->hasMany(User::class, 'created_by');
    }

    /**
     * Sermons created by user
     */
    public function sermons()
    {
        return $this->hasMany(Sermon::class, 'created_by');
    }

    /**
     * Events created by user
     */
    public function events()
    {
        return $this->hasMany(Event::class, 'created_by');
    }

    /**
     * Announcements created by user
     */
    public function announcements()
    {
        return $this->hasMany(Announcement::class, 'created_by');
    }

    /**
     * Galleries created by user
     */
    public function galleries()
    {
        return $this->hasMany(Gallery::class, 'created_by');
    }

    /**
     * Livestreams created by user
     */
    public function livestreams()
    {
        return $this->hasMany(Livestream::class, 'created_by');
    }

    public function ledMinistries()
    {
        return $this->hasMany(Ministry::class, 'leader_id');
    }

    /**
     * Check if user is Admin
     */
    public function isAdmin(): bool
    {
        return $this->hasRole('admin');
    }

    /**
     * Check if user has one of the given roles.
     */
    public function hasRole(string ...$roles): bool
    {
        $role = $this->relationLoaded('role') ? $this->role : $this->role()->first();

        if (! $role || $role->status !== 'active') {
            return false;
        }

        $roleName = strtolower($role->name);

        foreach ($roles as $role) {
            if ($roleName !== '' && $roleName === strtolower($role)) {
                return true;
            }
        }

        return false;
    }

    /**
     * Check if user is active
     */
    public function isActive(): bool
    {
        return $this->status === 'active';
    }

    public function permissionIds(): array
    {
        $role = $this->relationLoaded('role') ? $this->role : $this->role()->first();

        if (! $role || $role->status !== 'active') {
            return [];
        }

        if (strtolower($role->name) === 'admin') {
            return PermissionRegistry::ids();
        }

        return $role->permissionIds();
    }

    public function hasPermission(string $permission): bool
    {
        return in_array($permission, $this->permissionIds(), true);
    }

    public function hasAnyPermission(string ...$permissions): bool
    {
        if ($permissions === []) {
            return true;
        }

        foreach ($permissions as $permission) {
            if ($this->hasPermission($permission)) {
                return true;
            }
        }

        return false;
    }

    public function hasAllPermissions(string ...$permissions): bool
    {
        if ($permissions === []) {
            return true;
        }

        foreach ($permissions as $permission) {
            if (! $this->hasPermission($permission)) {
                return false;
            }
        }

        return true;
    }

    public function preferredLandingRouteName(): string
    {
        foreach ([
            'dashboard.view' => 'dashboard',
            'users.view' => 'admin.users',
            'roles.view' => 'admin.roles',
            'bible_verses.view' => 'admin.bible-verses',
        ] as $permission => $routeName) {
            if ($this->hasPermission($permission)) {
                return $routeName;
            }
        }

        return 'profile.edit';
    }

    public function preferredLandingRoute(array $parameters = [], bool $absolute = false): string
    {
        return route($this->preferredLandingRouteName(), $parameters, $absolute);
    }
}
