<?php

use App\Models\Announcement;
use App\Models\BibleVerse;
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
use Illuminate\Support\Str;
use Inertia\Inertia;



Route::get('/', function () {
    return Inertia::render('Home');
})->name('home');

Route::get('/sermons', function () {
    return Inertia::render('Sermons');
})->name('sermons');

Route::get('/events', function () {
    return Inertia::render('Events');
})->name('events');

Route::get('/devotional', function () {
    return Inertia::render('Devotional');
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

Route::get('/admin/dashboard', function () {
    return Inertia::render('Admin/Dashboard', [
        'stats' => [
            'users' => '156',
            'events' => '8',
            'announcements' => '12',
            'prayers' => '34',
        ]
    ]);
})->middleware(['auth', 'verified'])->name('admin.dashboard');

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

Route::prefix('backend')
    ->as('backend.')
    ->middleware(['backend.auth', 'role:admin'])
    ->group(function () {
        Route::apiResource('announcements', AnnouncementController::class);
        Route::apiResource('bible-verses', BibleVerseController::class);
        Route::apiResource('events', EventController::class);
        Route::apiResource('galleries', GalleryController::class);
        Route::apiResource('gallery-images', GalleryImageController::class);
        Route::apiResource('livestreams', LivestreamController::class);
        Route::apiResource('ministries', MinistryController::class);
        Route::apiResource('prayer-requests', PrayerRequestController::class);
        Route::apiResource('Sermons', SermonController::class);
        Route::apiResource('users', UserController::class);
        Route::apiResource('roles', RoleController::class);
    });

require __DIR__.'/auth.php';
