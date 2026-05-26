<?php

namespace App\Http\Controllers;

use App\Models\PrayerRequest;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PrayerRequestController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $prayerRequests = PrayerRequest::query()
            ->when($request->filled('search'), function ($query) use ($request) {
                $search = $request->string('search')->toString();

                $query->where(function ($subQuery) use ($search) {
                    $subQuery->where('name', 'like', "%{$search}%")
                        ->orWhere('request', 'like', "%{$search}%");
                });
            })
            ->latest('id')
            ->paginate($request->integer('per_page', 15));

        return response()->json($prayerRequests);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $this->validatePrayerRequest($request);

        $prayerRequest = PrayerRequest::create($validated);

        return response()->json([
            'message' => 'Prayer request created successfully.',
            'data' => $prayerRequest,
        ], 201);
    }

    public function show(PrayerRequest $prayerRequest): JsonResponse
    {
        return response()->json([
            'data' => $prayerRequest,
        ]);
    }

    public function update(Request $request, PrayerRequest $prayerRequest): JsonResponse
    {
        $validated = $this->validatePrayerRequest($request);

        $prayerRequest->update($validated);

        return response()->json([
            'message' => 'Prayer request updated successfully.',
            'data' => $prayerRequest,
        ]);
    }

    public function destroy(PrayerRequest $prayerRequest): JsonResponse
    {
        $prayerRequest->delete();

        return response()->json([
            'message' => 'Prayer request deleted successfully.',
        ]);
    }

    private function validatePrayerRequest(Request $request): array
    {
        return $request->validate([
            'name' => ['nullable', 'string', 'max:255'],
            'request' => ['required', 'string'],
        ]);
    }
}
