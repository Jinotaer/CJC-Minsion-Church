<?php

namespace App\Http\Controllers;

use App\Models\Livestream;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class LivestreamController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $livestreams = Livestream::query()
            ->with([
                'creator:id,uuid,name,email',
            ])
            ->when($request->filled('search'), function ($query) use ($request) {
                $search = $request->string('search')->toString();

                $query->where(function ($subQuery) use ($search) {
                    $subQuery->where('title', 'like', "%{$search}%")
                        ->orWhere('stream_url', 'like', "%{$search}%");
                });
            })
            ->when($request->filled('platform'), function ($query) use ($request) {
                $query->where('platform', $request->string('platform')->toString());
            })
            ->when($request->filled('status'), function ($query) use ($request) {
                $query->where('status', $request->string('status')->toString());
            })
            ->when($request->filled('scheduled_from'), function ($query) use ($request) {
                $query->where('scheduled_at', '>=', $request->date('scheduled_from'));
            })
            ->when($request->filled('scheduled_to'), function ($query) use ($request) {
                $query->where('scheduled_at', '<=', $request->date('scheduled_to'));
            })
            ->latest('scheduled_at')
            ->latest('id')
            ->paginate($request->integer('per_page', 15));

        return response()->json($livestreams);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $this->validateLivestream($request);
        $validated['created_by'] = $request->user()?->id;
        $validated = $this->normalizeLivestreamState($validated);

        $livestream = Livestream::create($validated)->load([
            'creator:id,uuid,name,email',
        ]);

        return response()->json([
            'message' => 'Livestream created successfully.',
            'data' => $livestream,
        ], 201);
    }

    public function show(Livestream $livestream): JsonResponse
    {
        return response()->json([
            'data' => $livestream->load([
                'creator:id,uuid,name,email',
            ]),
        ]);
    }

    public function update(Request $request, Livestream $livestream): JsonResponse
    {
        $validated = $this->validateLivestream($request);
        $validated = $this->normalizeLivestreamState($validated);

        $livestream->update($validated);

        return response()->json([
            'message' => 'Livestream updated successfully.',
            'data' => $livestream->load([
                'creator:id,uuid,name,email',
            ]),
        ]);
    }

    public function destroy(Livestream $livestream): JsonResponse
    {
        $livestream->delete();

        return response()->json([
            'message' => 'Livestream deleted successfully.',
        ]);
    }

    private function validateLivestream(Request $request): array
    {
        return $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'platform' => ['required', Rule::in(['youtube', 'facebook'])],
            'stream_url' => ['required', 'string', 'max:255'],
            'thumbnail' => ['nullable', 'string', 'max:255'],
            'status' => ['required', Rule::in(['scheduled', 'live', 'ended', 'cancelled'])],
            'scheduled_at' => ['nullable', 'date'],
            'started_at' => ['nullable', 'date', 'after_or_equal:scheduled_at'],
            'ended_at' => ['nullable', 'date', 'after_or_equal:started_at'],
        ]);
    }

    private function normalizeLivestreamState(array $validated): array
    {
        if (($validated['status'] ?? null) === 'scheduled') {
            $validated['started_at'] = null;
            $validated['ended_at'] = null;
        }

        if (($validated['status'] ?? null) === 'live') {
            $validated['started_at'] = $validated['started_at'] ?? now();
            $validated['ended_at'] = null;
        }

        if (($validated['status'] ?? null) === 'ended' && blank($validated['ended_at'] ?? null)) {
            $validated['ended_at'] = now();
        }

        if (($validated['status'] ?? null) === 'cancelled') {
            $validated['started_at'] = null;
            $validated['ended_at'] = null;
        }

        return $validated;
    }
}
