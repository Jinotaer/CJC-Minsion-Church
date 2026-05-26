<?php

namespace App\Http\Controllers;

use App\Models\Gallery;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class GalleryController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $galleries = Gallery::query()
            ->with([
                'creator:id,uuid,name,email',
            ])
            ->withCount('images')
            ->when($request->filled('search'), function ($query) use ($request) {
                $search = $request->string('search')->toString();

                $query->where(function ($subQuery) use ($search) {
                    $subQuery->where('title', 'like', "%{$search}%")
                        ->orWhere('description', 'like', "%{$search}%");
                });
            })
            ->when($request->filled('status'), function ($query) use ($request) {
                $query->where('status', $request->string('status')->toString());
            })
            ->latest('id')
            ->paginate($request->integer('per_page', 15));

        return response()->json($galleries);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $this->validateGallery($request);
        $validated['created_by'] = $request->user()?->id;

        $gallery = Gallery::create($validated)
            ->load(['creator:id,uuid,name,email'])
            ->loadCount('images');

        return response()->json([
            'message' => 'Gallery created successfully.',
            'data' => $gallery,
        ], 201);
    }

    public function show(Gallery $gallery): JsonResponse
    {
        return response()->json([
            'data' => $gallery->load([
                'creator:id,uuid,name,email',
                'images' => fn ($query) => $query->orderBy('sort_order')->orderBy('id'),
            ])->loadCount('images'),
        ]);
    }

    public function update(Request $request, Gallery $gallery): JsonResponse
    {
        $validated = $this->validateGallery($request);

        $gallery->update($validated);

        return response()->json([
            'message' => 'Gallery updated successfully.',
            'data' => $gallery->load([
                'creator:id,uuid,name,email',
            ])->loadCount('images'),
        ]);
    }

    public function destroy(Gallery $gallery): JsonResponse
    {
        $gallery->delete();

        return response()->json([
            'message' => 'Gallery deleted successfully.',
        ]);
    }

    private function validateGallery(Request $request): array
    {
        return $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'cover_image' => ['nullable', 'string', 'max:255'],
            'status' => ['required', Rule::in(['active', 'inactive'])],
        ]);
    }
}
