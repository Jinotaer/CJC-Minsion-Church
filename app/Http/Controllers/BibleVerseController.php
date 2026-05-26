<?php

namespace App\Http\Controllers;

use App\Models\BibleVerse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Inertia\Inertia;
use Symfony\Component\HttpFoundation\Response;

class BibleVerseController extends Controller
{
    public function index(Request $request)
    {
        $supportsFeaturing = $this->supportsFeaturing();
        $bibleVersesQuery = BibleVerse::query();

        if ($this->isApiRequest($request)) {
            $bibleVerses = $bibleVersesQuery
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
                ->when($supportsFeaturing && $request->has('is_featured'), function ($query) use ($request) {
                    $query->where('is_featured', $request->boolean('is_featured'));
                });

            if ($supportsFeaturing) {
                $bibleVerses->orderByDesc('is_featured');
            }

            $bibleVerses = $bibleVerses
                ->latest('id')
                ->paginate($request->integer('per_page', 15))
                ->through(fn (BibleVerse $bibleVerse) => $this->transformApiBibleVerse($bibleVerse));

            return response()->json($bibleVerses);
        }

        if ($supportsFeaturing) {
            $bibleVersesQuery->orderByDesc('is_featured');
        }

        $bibleVerses = $bibleVersesQuery
            ->latest('id')
            ->get()
            ->map(fn (BibleVerse $bibleVerse) => $this->transformWebBibleVerse($bibleVerse));

        return Inertia::render('users/Bible-verse', [
            'bibleVerses' => $bibleVerses,
            'supportsFeaturing' => $supportsFeaturing,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $this->validateBibleVerse($request);
        $isFeatured = $this->supportsFeaturing() ? ($validated['is_featured'] ?? false) : false;
        unset($validated['is_featured']);

        $bibleVerse = BibleVerse::create($validated);

        if ($isFeatured) {
            $this->setFeaturedState($bibleVerse, true);
            $bibleVerse->refresh();
        }

        if ($this->isApiRequest($request)) {
            return response()->json([
                'message' => 'Bible verse created successfully.',
                'data' => $this->transformApiBibleVerse($bibleVerse),
            ], Response::HTTP_CREATED);
        }

        return redirect()->back()->with('success', 'Bible verse created successfully');
    }

    public function show(BibleVerse $bibleVerse): JsonResponse
    {
        return response()->json([
            'data' => $this->transformApiBibleVerse($bibleVerse),
        ]);
    }

    public function update(Request $request, BibleVerse $bibleVerse)
    {
        $validated = $this->validateBibleVerse($request);
        $featureOverride = $this->supportsFeaturing() && array_key_exists('is_featured', $validated)
            ? $validated['is_featured']
            : null;
        unset($validated['is_featured']);

        $bibleVerse->update($validated);

        if ($featureOverride !== null) {
            $this->setFeaturedState($bibleVerse, (bool) $featureOverride);
            $bibleVerse->refresh();
        }

        if ($this->isApiRequest($request)) {
            return response()->json([
                'message' => 'Bible verse updated successfully.',
                'data' => $this->transformApiBibleVerse($bibleVerse),
            ]);
        }

        return redirect()->back()->with('success', 'Bible verse updated successfully');
    }

    public function updateFeatured(Request $request, BibleVerse $bibleVerse)
    {
        if (! $this->supportsFeaturing()) {
            return $this->featureNotAvailableResponse($request);
        }

        $validated = $request->validate([
            'is_featured' => ['required', 'boolean'],
        ]);

        $isFeatured = (bool) $validated['is_featured'];
        $this->setFeaturedState($bibleVerse, $isFeatured);
        $bibleVerse->refresh();

        if ($this->isApiRequest($request)) {
            return response()->json([
                'message' => $isFeatured ? 'Bible verse featured successfully.' : 'Bible verse unfeatured successfully.',
                'data' => $this->transformApiBibleVerse($bibleVerse),
            ]);
        }

        return redirect()->back()->with('success', $isFeatured ? 'Bible verse featured successfully.' : 'Bible verse unfeatured successfully.');
    }

    public function destroy(Request $request, BibleVerse $bibleVerse)
    {
        $bibleVerse->delete();

        if ($this->isApiRequest($request)) {
            return response()->json([
                'message' => 'Bible verse deleted successfully.',
            ]);
        }

        return redirect()->back()->with('success', 'Bible verse deleted successfully');
    }

    private function validateBibleVerse(Request $request): array
    {
        $validated = $request->validate([
            'book' => ['required', 'string', 'max:255'],
            'chapter' => ['required', 'integer', 'min:1'],
            'verse' => ['required', 'integer', 'min:1'],
            'verse_text' => ['required', 'string'],
            'is_featured' => ['sometimes', 'boolean'],
        ]);

        if (array_key_exists('is_featured', $validated)) {
            $validated['is_featured'] = $request->boolean('is_featured');
        }

        return $validated;
    }

    private function transformWebBibleVerse(BibleVerse $bibleVerse): array
    {
        return [
            'id' => $bibleVerse->id,
            'uuid' => $bibleVerse->uuid,
            'book' => $bibleVerse->book,
            'chapter' => $bibleVerse->chapter,
            'verse' => $bibleVerse->verse,
            'reference' => "{$bibleVerse->book} {$bibleVerse->chapter}:{$bibleVerse->verse}",
            'verse_text' => $bibleVerse->verse_text,
            'is_featured' => $this->supportsFeaturing() ? (bool) $bibleVerse->is_featured : false,
            'created' => $bibleVerse->created_at?->format('M d, Y'),
        ];
    }

    private function transformApiBibleVerse(BibleVerse $bibleVerse): array
    {
        return [
            'id' => $bibleVerse->id,
            'uuid' => $bibleVerse->uuid,
            'book' => $bibleVerse->book,
            'chapter' => $bibleVerse->chapter,
            'verse' => $bibleVerse->verse,
            'reference' => "{$bibleVerse->book} {$bibleVerse->chapter}:{$bibleVerse->verse}",
            'verse_text' => $bibleVerse->verse_text,
            'is_featured' => $this->supportsFeaturing() ? (bool) $bibleVerse->is_featured : false,
            'created_at' => $bibleVerse->created_at?->toISOString(),
            'updated_at' => $bibleVerse->updated_at?->toISOString(),
        ];
    }

    private function setFeaturedState(BibleVerse $bibleVerse, bool $isFeatured): void
    {
        DB::transaction(function () use ($bibleVerse, $isFeatured) {
            if ($isFeatured) {
                BibleVerse::query()
                    ->whereKeyNot($bibleVerse->getKey())
                    ->where('is_featured', true)
                    ->update(['is_featured' => false]);
            }

            $bibleVerse->forceFill([
                'is_featured' => $isFeatured,
            ])->save();
        });
    }

    private function isApiRequest(Request $request): bool
    {
        return $request->expectsJson() || $request->is('backend/*');
    }

    private function supportsFeaturing(): bool
    {
        static $supportsFeaturing;

        return $supportsFeaturing ??= Schema::hasTable('bible_verses')
            && Schema::hasColumn('bible_verses', 'is_featured');
    }

    private function featureNotAvailableResponse(Request $request)
    {
        $message = 'Bible verse featuring is not available until the latest migrations are run.';

        if ($this->isApiRequest($request)) {
            return response()->json([
                'message' => $message,
            ], Response::HTTP_CONFLICT);
        }

        return redirect()->back()->with('error', $message);
    }
}
