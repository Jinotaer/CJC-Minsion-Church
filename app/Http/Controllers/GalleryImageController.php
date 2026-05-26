<?php

namespace App\Http\Controllers;

use App\Models\GalleryImage;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class GalleryImageController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $galleryImages = GalleryImage::query()
            ->with([
                'gallery:id,uuid,title,status',
            ])
            ->when($request->filled('gallery_id'), function ($query) use ($request) {
                $query->where('gallery_id', $request->integer('gallery_id'));
            })
            ->when($request->filled('search'), function ($query) use ($request) {
                $search = $request->string('search')->toString();

                $query->where('caption', 'like', "%{$search}%");
            })
            ->orderBy('sort_order')
            ->latest('id')
            ->paginate($request->integer('per_page', 15));

        return response()->json($galleryImages);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $this->validateGalleryImage($request);

        $galleryImage = GalleryImage::create($validated)->load([
            'gallery:id,uuid,title,status',
        ]);

        return response()->json([
            'message' => 'Gallery image created successfully.',
            'data' => $galleryImage,
        ], 201);
    }

    public function show(GalleryImage $galleryImage): JsonResponse
    {
        return response()->json([
            'data' => $galleryImage->load([
                'gallery:id,uuid,title,status',
            ]),
        ]);
    }

    public function update(Request $request, GalleryImage $galleryImage): JsonResponse
    {
        $validated = $this->validateGalleryImage($request);

        $galleryImage->update($validated);

        return response()->json([
            'message' => 'Gallery image updated successfully.',
            'data' => $galleryImage->load([
                'gallery:id,uuid,title,status',
            ]),
        ]);
    }

    public function destroy(GalleryImage $galleryImage): JsonResponse
    {
        $galleryImage->delete();

        return response()->json([
            'message' => 'Gallery image deleted successfully.',
        ]);
    }

    private function validateGalleryImage(Request $request): array
    {
        return $request->validate([
            'gallery_id' => ['required', 'integer', 'exists:galleries,id'],
            'image' => ['required', 'string', 'max:255'],
            'caption' => ['nullable', 'string', 'max:255'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
        ]);
    }
}
