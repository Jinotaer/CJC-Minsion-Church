<?php

namespace App\Http\Controllers;

use App\Models\Role;
use App\Support\PermissionRegistry;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Symfony\Component\HttpFoundation\Response;

class RoleController extends Controller
{
    public function index(Request $request)
    {
        $rolesQuery = Role::query()->withCount('users');

        if ($this->isApiRequest($request)) {
            $roles = $rolesQuery
                ->when($request->filled('status'), fn ($query) => $query->where('status', $request->string('status')->toString()))
                ->when($request->filled('search'), function ($query) use ($request) {
                    $search = $request->string('search')->toString();

                    $query->where(function ($subQuery) use ($search) {
                        $subQuery->where('name', 'like', "%{$search}%")
                            ->orWhere('description', 'like', "%{$search}%");
                    });
                })
                ->latest('id')
                ->paginate($request->integer('per_page', 15))
                ->through(fn (Role $role) => $this->transformApiRole($role));

            return response()->json($roles);
        }

        $roles = $rolesQuery
            ->latest()
            ->get()
            ->map(fn (Role $role) => $this->transformWebRole($role));

        return Inertia::render('users/Roles', [
            'roles' => $roles,
            'availablePermissions' => PermissionRegistry::groups(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255', Rule::unique('roles', 'name')],
            'description' => ['nullable', 'string'],
            'status' => ['required', Rule::in(['active', 'inactive'])],
            'permissions' => ['nullable', 'array'],
            'permissions.*' => ['string', Rule::in(PermissionRegistry::ids())],
        ]);

        $role = Role::create([
            'name' => $validated['name'],
            'description' => $validated['description'] ?? null,
            'status' => $validated['status'],
            'permissions' => $validated['permissions'] ?? [],
        ])->loadCount('users');

        if ($this->isApiRequest($request)) {
            return response()->json([
                'message' => 'Role created successfully.',
                'data' => $this->transformApiRole($role),
            ], Response::HTTP_CREATED);
        }

        return redirect()->back()->with('success', 'Role created successfully');
    }

    public function show(Request $request, Role $role): JsonResponse
    {
        return response()->json([
            'data' => $this->transformApiRole($role->loadCount('users')),
        ]);
    }

    public function update(Request $request, Role $role)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255', Rule::unique('roles', 'name')->ignore($role->id)],
            'description' => ['nullable', 'string'],
            'status' => ['required', Rule::in(['active', 'inactive'])],
            'permissions' => ['nullable', 'array'],
            'permissions.*' => ['string', Rule::in(PermissionRegistry::ids())],
        ]);

        $role->update([
            'name' => $validated['name'],
            'description' => $validated['description'] ?? null,
            'status' => $validated['status'],
            'permissions' => $validated['permissions'] ?? [],
        ]);

        $role->loadCount('users');

        if ($this->isApiRequest($request)) {
            return response()->json([
                'message' => 'Role updated successfully.',
                'data' => $this->transformApiRole($role),
            ]);
        }

        return redirect()->back()->with('success', 'Role updated successfully');
    }

    public function destroy(Request $request, Role $role)
    {
        if ($role->users()->exists()) {
            if ($this->isApiRequest($request)) {
                return response()->json([
                    'message' => 'Cannot delete role with assigned users.',
                ], Response::HTTP_UNPROCESSABLE_ENTITY);
            }

            return redirect()->back()->with('error', 'Cannot delete role with assigned users');
        }

        $role->delete();

        if ($this->isApiRequest($request)) {
            return response()->json([
                'message' => 'Role deleted successfully.',
            ]);
        }

        return redirect()->back()->with('success', 'Role deleted successfully');
    }

    private function transformWebRole(Role $role): array
    {
        return [
            'id' => $role->id,
            'uuid' => $role->uuid,
            'name' => $role->name,
            'description' => $role->description,
            'users' => $role->users_count,
            'status' => $role->status,
            'permissions' => $role->permissionIds(),
            'created' => $role->created_at->format('M d, Y'),
        ];
    }

    private function transformApiRole(Role $role): array
    {
        return [
            'id' => $role->id,
            'uuid' => $role->uuid,
            'name' => $role->name,
            'description' => $role->description,
            'status' => $role->status,
            'permissions' => $role->permissionIds(),
            'users_count' => $role->users_count,
            'created_at' => $role->created_at?->toISOString(),
            'updated_at' => $role->updated_at?->toISOString(),
        ];
    }

    private function isApiRequest(Request $request): bool
    {
        return $request->expectsJson() || $request->is('backend/*');
    }
}
