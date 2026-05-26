<?php

namespace App\Http\Controllers;

use App\Models\Announcement;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class AnnouncementController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $announcements = Announcement::query()
            ->with([
                'creator:id,uuid,name,email',
            ])
            ->when($request->filled('search'), function ($query) use ($request) {
                $search = $request->string('search')->toString();

                $query->where(function ($subQuery) use ($search) {
                    $subQuery->where('title', 'like', "%{$search}%")
                        ->orWhere('content', 'like', "%{$search}%");
                });
            })
            ->when($request->filled('status'), function ($query) use ($request) {
                $query->where('status', $request->string('status')->toString());
            })
            ->when($request->has('is_featured'), function ($query) use ($request) {
                $query->where('is_featured', $request->boolean('is_featured'));
            })
            ->latest('published_at')
            ->latest('id')
            ->paginate($request->integer('per_page', 15));

        return response()->json($announcements);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $this->validateAnnouncement($request);
        $validated['created_by'] = $request->user()?->id;

        $announcement = Announcement::create($validated)->load([
            'creator:id,uuid,name,email',
        ]);

        return response()->json([
            'message' => 'Announcement created successfully.',
            'data' => $announcement,
        ], 201);
    }

    public function show(Announcement $announcement): JsonResponse
    {
        return response()->json([
            'data' => $announcement->load([
                'creator:id,uuid,name,email',
            ]),
        ]);
    }

    public function update(Request $request, Announcement $announcement): JsonResponse
    {
        $validated = $this->validateAnnouncement($request);

        $announcement->update($validated);

        return response()->json([
            'message' => 'Announcement updated successfully.',
            'data' => $announcement->load([
                'creator:id,uuid,name,email',
            ]),
        ]);
    }

    public function destroy(Announcement $announcement): JsonResponse
    {
        $announcement->delete();

        return response()->json([
            'message' => 'Announcement deleted successfully.',
        ]);
    }

    private function validateAnnouncement(Request $request): array
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'content' => ['required', 'string'],
            'image' => ['nullable', 'string', 'max:255'],
            'status' => ['required', Rule::in(['draft', 'published', 'archived'])],
            'is_featured' => ['nullable', 'boolean'],
            'published_at' => ['nullable', 'date'],
        ]);

        if (array_key_exists('is_featured', $validated)) {
            $validated['is_featured'] = $request->boolean('is_featured');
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
