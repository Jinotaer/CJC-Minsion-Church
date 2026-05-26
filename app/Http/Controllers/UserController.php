<?php

namespace App\Http\Controllers;

use App\Models\Role;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules;
use Inertia\Inertia;
use Symfony\Component\HttpFoundation\Response;

class UserController extends Controller
{
    public function index(Request $request)
    {
        $usersQuery = User::query()->with('role:id,uuid,name,status,permissions');

        if ($this->isApiRequest($request)) {
            $users = $usersQuery
                ->when($request->filled('search'), function ($query) use ($request) {
                    $search = $request->string('search')->toString();

                    $query->where(function ($subQuery) use ($search) {
                        $subQuery->where('name', 'like', "%{$search}%")
                            ->orWhere('email', 'like', "%{$search}%");
                    });
                })
                ->when($request->filled('status'), fn ($query) => $query->where('status', $request->string('status')->toString()))
                ->when($request->filled('role_id'), fn ($query) => $query->where('role_id', $request->integer('role_id')))
                ->latest('id')
                ->paginate($request->integer('per_page', 15))
                ->through(fn (User $user) => $this->transformApiUser($user));

            return response()->json($users);
        }

        $users = $usersQuery
            ->latest()
            ->get()
            ->map(fn (User $user) => $this->transformWebUser($user));

        $roles = Role::query()
            ->where('status', 'active')
            ->get(['id', 'uuid', 'name']);

        return Inertia::render('users/Users', [
            'users' => $users,
            'roles' => $roles,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', Rule::unique('users', 'email')],
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
            'role_id' => $this->activeRoleRule(),
            'status' => $this->userStatusRule(),
        ]);

        if (($validated['status'] ?? 'active') !== 'active' && ! $request->user()?->hasPermission('users.ban')) {
            return $this->forbiddenRequest($request);
        }

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            'role_id' => $validated['role_id'],
            'status' => $validated['status'],
            'created_by' => $request->user()?->id,
        ])->load('role:id,uuid,name,status,permissions');

        if ($this->isApiRequest($request)) {
            return response()->json([
                'message' => 'User created successfully.',
                'data' => $this->transformApiUser($user),
            ], Response::HTTP_CREATED);
        }

        return redirect()->back()->with('success', 'User created successfully');
    }

    public function show(Request $request, User $user): JsonResponse
    {
        return response()->json([
            'data' => $this->transformApiUser(
                $user->load('role:id,uuid,name,status,permissions')
            ),
        ]);
    }

    public function update(Request $request, User $user)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', Rule::unique('users', 'email')->ignore($user->id)],
            'password' => ['nullable', 'confirmed', Rules\Password::defaults()],
            'role_id' => $this->activeRoleRule(),
            'status' => $this->userStatusRule(),
        ]);

        if (($validated['status'] ?? $user->status) !== $user->status && ! $request->user()?->hasPermission('users.ban')) {
            return $this->forbiddenRequest($request);
        }

        $user->update([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'role_id' => $validated['role_id'],
            'status' => $validated['status'],
        ]);

        if (! empty($validated['password'])) {
            $user->update([
                'password' => Hash::make($validated['password']),
            ]);
        }

        $user->load('role:id,uuid,name,status,permissions');

        if ($this->isApiRequest($request)) {
            return response()->json([
                'message' => 'User updated successfully.',
                'data' => $this->transformApiUser($user),
            ]);
        }

        return redirect()->back()->with('success', 'User updated successfully');
    }

    public function updateStatus(Request $request, User $user)
    {
        $validated = $request->validate([
            'status' => $this->userStatusRule(),
        ]);

        $user->update([
            'status' => $validated['status'],
        ]);

        $user->load('role:id,uuid,name,status,permissions');

        if ($this->isApiRequest($request)) {
            return response()->json([
                'message' => 'User status updated successfully.',
                'data' => $this->transformApiUser($user),
            ]);
        }

        return redirect()->back()->with('success', 'User status updated successfully');
    }

    public function destroy(Request $request, User $user)
    {
        if ($request->user()?->is($user)) {
            if ($this->isApiRequest($request)) {
                return response()->json([
                    'message' => 'You cannot delete your own account.',
                ], Response::HTTP_UNPROCESSABLE_ENTITY);
            }

            return redirect()->back()->with('error', 'You cannot delete your own account.');
        }

        $user->delete();

        if ($this->isApiRequest($request)) {
            return response()->json([
                'message' => 'User deleted successfully.',
            ]);
        }

        return redirect()->back()->with('success', 'User deleted successfully');
    }

    private function activeRoleRule(): array
    {
        return [
            'required',
            Rule::exists('roles', 'id')->where(fn ($query) => $query->where('status', 'active')),
        ];
    }

    private function userStatusRule(): array
    {
        return [
            'required',
            Rule::in(['active', 'inactive', 'banned']),
        ];
    }

    private function transformWebUser(User $user): array
    {
        return [
            'id' => $user->id,
            'uuid' => $user->uuid,
            'name' => $user->name,
            'email' => $user->email,
            'role_id' => $user->role_id,
            'role' => $user->role?->name ?? 'No Role',
            'status' => $user->status,
            'created' => $user->created_at->format('M d, Y'),
        ];
    }

    private function transformApiUser(User $user): array
    {
        return [
            'id' => $user->id,
            'uuid' => $user->uuid,
            'name' => $user->name,
            'email' => $user->email,
            'status' => $user->status,
            'created_by' => $user->created_by,
            'role' => $user->role ? [
                'id' => $user->role->id,
                'uuid' => $user->role->uuid,
                'name' => $user->role->name,
                'status' => $user->role->status,
            ] : null,
            'created_at' => $user->created_at?->toISOString(),
            'updated_at' => $user->updated_at?->toISOString(),
        ];
    }

    private function isApiRequest(Request $request): bool
    {
        return $request->expectsJson() || $request->is('backend/*');
    }

    private function forbiddenRequest(Request $request): JsonResponse
    {
        if ($this->isApiRequest($request)) {
            return response()->json([
                'message' => 'Forbidden.',
            ], Response::HTTP_FORBIDDEN);
        }

        abort(Response::HTTP_FORBIDDEN);
    }
}
