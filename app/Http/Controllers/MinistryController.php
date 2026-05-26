<?php

namespace App\Http\Controllers;

use App\Models\Ministry;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class MinistryController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $ministries = Ministry::query()
            ->with([
                'leader:id,uuid,name,email',
            ])
            ->when($request->filled('search'), function ($query) use ($request) {
                $search = $request->string('search')->toString();

                $query->where(function ($subQuery) use ($search) {
                    $subQuery->where('name', 'like', "%{$search}%")
                        ->orWhere('description', 'like', "%{$search}%")
                        ->orWhere('schedule', 'like', "%{$search}%");
                });
            })
            ->when($request->filled('status'), function ($query) use ($request) {
                $query->where('status', $request->string('status')->toString());
            })
            ->when($request->filled('leader_id'), function ($query) use ($request) {
                $query->where('leader_id', $request->integer('leader_id'));
            })
            ->latest('id')
            ->paginate($request->integer('per_page', 15));

        return response()->json($ministries);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $this->validateMinistry($request);

        $ministry = Ministry::create($validated)->load([
            'leader:id,uuid,name,email',
        ]);

        return response()->json([
            'message' => 'Ministry created successfully.',
            'data' => $ministry,
        ], 201);
    }

    public function show(Ministry $ministry): JsonResponse
    {
        return response()->json([
            'data' => $ministry->load([
                'leader:id,uuid,name,email',
            ]),
        ]);
    }

    public function update(Request $request, Ministry $ministry): JsonResponse
    {
        $validated = $this->validateMinistry($request);

        $ministry->update($validated);

        return response()->json([
            'message' => 'Ministry updated successfully.',
            'data' => $ministry->load([
                'leader:id,uuid,name,email',
            ]),
        ]);
    }

    public function destroy(Ministry $ministry): JsonResponse
    {
        $ministry->delete();

        return response()->json([
            'message' => 'Ministry deleted successfully.',
        ]);
    }

    private function validateMinistry(Request $request): array
    {
        return $request->validate([
            'leader_id' => ['nullable', 'integer', 'exists:users,id'],
            'name' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'image' => ['nullable', 'string', 'max:255'],
            'schedule' => ['nullable', 'string', 'max:255'],
            'status' => ['required', Rule::in(['active', 'inactive'])],
        ]);
    }
}
