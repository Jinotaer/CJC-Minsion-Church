<?php

namespace App\Http\Controllers;

use App\Models\BibleVerse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class BibleVerseController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $bibleVerses = BibleVerse::query()
            ->when($request->filled('search'), function ($query) use ($request) {
                $search = $request->string('search')->toString();

                $query->where(function ($subQuery) use ($search) {
                    $subQuery->where('book', 'like', "%{$search}%")
                        ->orWhere('verse_text', 'like', "%{$search}%");
                });
            })
            ->when($request->filled('book'), function ($query) use ($request) {
                $query->where('book', $request->string('book')->toString());
            })
            ->when($request->filled('chapter'), function ($query) use ($request) {
                $query->where('chapter', $request->integer('chapter'));
            })
            ->when($request->filled('verse'), function ($query) use ($request) {
                $query->where('verse', $request->integer('verse'));
            })
            ->latest('id')
            ->paginate($request->integer('per_page', 15));

        return response()->json($bibleVerses);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $this->validateBibleVerse($request);

        $bibleVerse = BibleVerse::create($validated);

        return response()->json([
            'message' => 'Bible verse created successfully.',
            'data' => $bibleVerse,
        ], 201);
    }

    public function show(BibleVerse $bibleVerse): JsonResponse
    {
        return response()->json([
            'data' => $bibleVerse,
        ]);
    }

    public function update(Request $request, BibleVerse $bibleVerse): JsonResponse
    {
        $validated = $this->validateBibleVerse($request);

        $bibleVerse->update($validated);

        return response()->json([
            'message' => 'Bible verse updated successfully.',
            'data' => $bibleVerse,
        ]);
    }

    public function destroy(BibleVerse $bibleVerse): JsonResponse
    {
        $bibleVerse->delete();

        return response()->json([
            'message' => 'Bible verse deleted successfully.',
        ]);
    }

    private function validateBibleVerse(Request $request): array
    {
        return $request->validate([
            'book' => ['required', 'string', 'max:255'],
            'chapter' => ['required', 'integer', 'min:1'],
            'verse' => ['required', 'integer', 'min:1'],
            'verse_text' => ['required', 'string'],
        ]);
    }
}
