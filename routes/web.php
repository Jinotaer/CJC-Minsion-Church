<?php

use App\Models\BibleVerse;
use App\Models\Announcement;
use App\Http\Controllers\AnnouncementController;
use App\Http\Controllers\BibleVerseController;
use App\Http\Controllers\EventController;
use App\Http\Controllers\GalleryController;
use App\Http\Controllers\GalleryImageController;
use App\Http\Controllers\LivestreamController;
use App\Http\Controllers\MinistryController;
use App\Http\Controllers\PrayerRequestController;
use App\Http\Controllers\RoleController;
use App\Http\Controllers\SermonController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Schema;
use Inertia\Inertia;

$resolveVerseOfTheDay = function (): ?array {
    if (! Schema::hasTable('bible_verses')) {
        return null;
    }

    $featuredVerse = Schema::hasColumn('bible_verses', 'is_featured')
        ? BibleVerse::query()->where('is_featured', true)->latest('id')->first()
        : null;

    $bibleVerse = $featuredVerse ?? BibleVerse::query()->latest('id')->first();

    if (! $bibleVerse) {
        return null;
    }

    return [
        'text' => $bibleVerse->verse_text,
        'reference' => "{$bibleVerse->book} {$bibleVerse->chapter}:{$bibleVerse->verse}",
    ];
};

Route::get('/', function () use ($resolveVerseOfTheDay) {
    return Inertia::render('Home', [
        'verseOfTheDay' => $resolveVerseOfTheDay(),
    ]);
})->name('home');

Route::get('/sermons', function () {
    return Inertia::render('Sermons');
})->name('sermons');

Route::get('/events', function () {
    return Inertia::render('Events');
})->name('events');

Route::get('/devotional', function () use ($resolveVerseOfTheDay) {
    return Inertia::render('Devotional', [
        'verseOfTheDay' => $resolveVerseOfTheDay(),
    ]);
})->name('devotional');

Route::get('/announcements', function () {
    $announcements = Announcement::where('status', 'published')
        ->latest('published_at')
        ->get();
    return Inertia::render('Announcement', ['announcements' => $announcements]);
})->name('announcements');

Route::get('/about', function () {
    return Inertia::render('About');
})->name('about');

Route::get('/livestream', function () {
    return Inertia::render('Livestream');
})->name('livestream');

Route::get('/gallery', function () {
    return Inertia::render('Gallery');
})->name('gallery');

Route::get('/prayer', function () {
    return Inertia::render('PrayerRequest');
})->name('prayer');

Route::get('/ministries', function () {
    return Inertia::render('Ministries');
})->name('ministries');

$adminDashboard = function () {
    return Inertia::render('users/Dashboard', [
        'stats' => [
            'sermons' => '156',
            'events' => '8',
            'announcements' => '12',
            'prayers' => '34',
            'contacts' => '15',
            'ministries' => '6',
            'galleries' => '10',
            'livestreamStatus' => 'Online',
        ],
    ]);
};

Route::get('/dashboard', $adminDashboard)
    ->middleware(['auth', 'verified', 'permission:dashboard.view'])
    ->name('dashboard');

Route::middleware(['auth', 'verified'])
    ->prefix('users')
    ->group(function () use ($adminDashboard) {
        Route::get('/dashboard', $adminDashboard)
            ->middleware('permission:dashboard.view')
            ->name('admin.dashboard');

        Route::controller(UserController::class)
            ->prefix('users')
            ->group(function () {
                Route::get('/', 'index')
                    ->middleware('permission:users.view')
                    ->name('admin.users');

                Route::post('/', 'store')
                    ->middleware('permission:users.create,roles.assign')
                    ->name('admin.users.store');

                Route::put('/{user}', 'update')
                    ->middleware('permission:users.edit,roles.assign')
                    ->name('admin.users.update');

                Route::put('/{user}/status', 'updateStatus')
                    ->middleware('permission:users.ban')
                    ->name('admin.users.update-status');

                Route::delete('/{user}', 'destroy')
                    ->middleware('permission:users.delete')
                    ->name('admin.users.destroy');
            });

        Route::controller(RoleController::class)
            ->prefix('roles')
            ->group(function () {
                Route::get('/', 'index')
                    ->middleware('permission:roles.view')
                    ->name('admin.roles');

                Route::post('/', 'store')
                    ->middleware('permission:roles.create')
                    ->name('admin.roles.store');

                Route::put('/{role}', 'update')
                    ->middleware('permission:roles.edit')
                    ->name('admin.roles.update');

                Route::delete('/{role}', 'destroy')
                    ->middleware('permission:roles.delete')
                    ->name('admin.roles.destroy');
            });

        Route::controller(BibleVerseController::class)
            ->prefix('bible-verses')
            ->group(function () {
                Route::get('/', 'index')
                    ->middleware('permission:bible_verses.view')
                    ->name('admin.bible-verses');

                Route::post('/', 'store')
                    ->middleware('permission:bible_verses.create')
                    ->name('admin.bible-verses.store');

                Route::put('/{bibleVerse}', 'update')
                    ->middleware('permission:bible_verses.edit')
                    ->name('admin.bible-verses.update');

                Route::put('/{bibleVerse}/feature', 'updateFeatured')
                    ->middleware('permission:bible_verses.edit')
                    ->name('admin.bible-verses.feature');

                Route::delete('/{bibleVerse}', 'destroy')
                    ->middleware('permission:bible_verses.delete')
                    ->name('admin.bible-verses.destroy');
            });
    });

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

$protectBackendResource = function (
    string $resource,
    string $controller,
    string $viewPermission,
    string $createPermission,
    string $editPermission,
    string $deletePermission
) {
    return Route::apiResource($resource, $controller)
        ->middlewareFor(['index', 'show'], "permission:{$viewPermission}")
        ->middlewareFor('store', "permission:{$createPermission}")
        ->middlewareFor('update', "permission:{$editPermission}")
        ->middlewareFor('destroy', "permission:{$deletePermission}");
};

Route::prefix('backend')
    ->as('backend.')
    ->middleware(['backend.auth'])
    ->group(function () use ($protectBackendResource) {
        $protectBackendResource('announcements', AnnouncementController::class, 'announcements.view', 'announcements.create', 'announcements.edit', 'announcements.delete');
        $protectBackendResource('bible-verses', BibleVerseController::class, 'bible_verses.view', 'bible_verses.create', 'bible_verses.edit', 'bible_verses.delete');
        Route::put('bible-verses/{bibleVerse}/feature', [BibleVerseController::class, 'updateFeatured'])
            ->middleware('permission:bible_verses.edit')
            ->name('bible-verses.feature');
        $protectBackendResource('events', EventController::class, 'events.view', 'events.create', 'events.edit', 'events.delete');
        $protectBackendResource('galleries', GalleryController::class, 'galleries.view', 'galleries.create', 'galleries.edit', 'galleries.delete');
        $protectBackendResource('gallery-images', GalleryImageController::class, 'galleries.view', 'galleries.upload', 'galleries.edit', 'galleries.delete');
        $protectBackendResource('livestreams', LivestreamController::class, 'livestreams.view', 'livestreams.create', 'livestreams.edit', 'livestreams.delete');
        $protectBackendResource('ministries', MinistryController::class, 'ministries.view', 'ministries.create', 'ministries.edit', 'ministries.delete');
        $protectBackendResource('prayer-requests', PrayerRequestController::class, 'prayers.view', 'prayers.create', 'prayers.edit', 'prayers.delete');
        $protectBackendResource('Sermons', SermonController::class, 'sermons.view', 'sermons.create', 'sermons.edit', 'sermons.delete');
        $protectBackendResource('users', UserController::class, 'users.view', 'users.create,roles.assign', 'users.edit,roles.assign', 'users.delete');
        $protectBackendResource('roles', RoleController::class, 'roles.view', 'roles.create', 'roles.edit', 'roles.delete');
    });

require __DIR__.'/auth.php';
