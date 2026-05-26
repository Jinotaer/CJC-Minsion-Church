<?php

namespace App\Http\Controllers;

use App\Models\Sermon;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class SermonController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $sermons = Sermon::query()
            ->with([
                'creator:id,uuid,name,email',
            ])
            ->when($request->filled('search'), function ($query) use ($request) {
                $search = $request->string('search')->toString();

                $query->where(function ($subQuery) use ($search) {
                    $subQuery->where('title', 'like', "%{$search}%")
                        ->orWhere('preacher', 'like', "%{$search}%")
                        ->orWhere('description', 'like', "%{$search}%")
                        ->orWhere('category', 'like', "%{$search}%");
                });
            })
            ->when($request->filled('status'), function ($query) use ($request) {
                $query->where('status', $request->string('status')->toString());
            })
            ->when($request->filled('category'), function ($query) use ($request) {
                $query->where('category', $request->string('category')->toString());
            })
            ->when($request->has('featured'), function ($query) use ($request) {
                $query->where('featured', $request->boolean('featured'));
            })
            ->latest('published_at')
            ->latest('id')
            ->paginate($request->integer('per_page', 15));

        return response()->json($sermons);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $this->validateSermon($request);
        $validated['created_by'] = $request->user()?->id;
        $validated = $this->normalizeSermonState($request, $validated);

        $sermon = Sermon::create($validated)->load([
            'creator:id,uuid,name,email',
        ]);

        return response()->json([
            'message' => 'Sermon created successfully.',
            'data' => $sermon,
        ], 201);
    }

    public function show(Sermon $sermon): JsonResponse
    {
        return response()->json([
            'data' => $sermon->load([
                'creator:id,uuid,name,email',
            ]),
        ]);
    }

    public function update(Request $request, Sermon $sermon): JsonResponse
    {
        $validated = $this->validateSermon($request);
        $validated = $this->normalizeSermonState($request, $validated);

        $sermon->update($validated);

        return response()->json([
            'message' => 'Sermon updated successfully.',
            'data' => $sermon->load([
                'creator:id,uuid,name,email',
            ]),
        ]);
    }

    public function destroy(Sermon $sermon): JsonResponse
    {
        $sermon->delete();

        return response()->json([
            'message' => 'Sermon deleted successfully.',
        ]);
    }

    private function validateSermon(Request $request): array
    {
        return $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'preacher' => ['nullable', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'video_url' => ['nullable', 'string', 'max:255'],
            'thumbnail' => ['nullable', 'string', 'max:255'],
            'category' => ['nullable', 'string', 'max:255'],
            'status' => ['required', Rule::in(['draft', 'published', 'archived'])],
            'featured' => ['nullable', 'boolean'],
            'published_at' => ['nullable', 'date'],
        ]);
    }

    private function normalizeSermonState(Request $request, array $validated): array
    {
        if (array_key_exists('featured', $validated)) {
            $validated['featured'] = $request->boolean('featured');
        }

        if (($validated['status'] ?? null) === 'draft') {
            $validated['published_at'] = null;
        }

        if (($validated['status'] ?? null) === 'published' && blank($validated['published_at'] ?? null)) {
            $validated['published_at'] = now();
        }

        return $validated;
    }
}
