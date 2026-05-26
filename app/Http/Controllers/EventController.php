<?php

namespace App\Http\Controllers;

use App\Models\Event;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class EventController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $events = Event::query()
            ->with([
                'creator:id,uuid,name,email',
            ])
            ->when($request->filled('search'), function ($query) use ($request) {
                $search = $request->string('search')->toString();

                $query->where(function ($subQuery) use ($search) {
                    $subQuery->where('title', 'like', "%{$search}%")
                        ->orWhere('description', 'like', "%{$search}%")
                        ->orWhere('location', 'like', "%{$search}%");
                });
            })
            ->when($request->filled('status'), function ($query) use ($request) {
                $query->where('status', $request->string('status')->toString());
            })
            ->when($request->filled('start_date_from'), function ($query) use ($request) {
                $query->where('start_date', '>=', $request->date('start_date_from'));
            })
            ->when($request->filled('start_date_to'), function ($query) use ($request) {
                $query->where('start_date', '<=', $request->date('start_date_to'));
            })
            ->orderBy('start_date')
            ->latest('id')
            ->paginate($request->integer('per_page', 15));

        return response()->json($events);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $this->validateEvent($request);
        $validated['created_by'] = $request->user()?->id;

        $event = Event::create($validated)->load([
            'creator:id,uuid,name,email',
        ]);

        return response()->json([
            'message' => 'Event created successfully.',
            'data' => $event,
        ], 201);
    }

    public function show(Event $event): JsonResponse
    {
        return response()->json([
            'data' => $event->load([
                'creator:id,uuid,name,email',
            ]),
        ]);
    }

    public function update(Request $request, Event $event): JsonResponse
    {
        $validated = $this->validateEvent($request);

        $event->update($validated);

        return response()->json([
            'message' => 'Event updated successfully.',
            'data' => $event->load([
                'creator:id,uuid,name,email',
            ]),
        ]);
    }

    public function destroy(Event $event): JsonResponse
    {
        $event->delete();

        return response()->json([
            'message' => 'Event deleted successfully.',
        ]);
    }

    private function validateEvent(Request $request): array
    {
        return $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'location' => ['nullable', 'string', 'max:255'],
            'banner' => ['nullable', 'string', 'max:255'],
            'start_date' => ['required', 'date'],
            'end_date' => ['nullable', 'date', 'after_or_equal:start_date'],
            'capacity' => ['nullable', 'integer', 'min:1'],
            'status' => ['required', Rule::in(['upcoming', 'ongoing', 'finished', 'cancelled'])],
        ]);
    }
}
