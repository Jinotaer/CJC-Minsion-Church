<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('bible_verses', function (Blueprint $table) {
            $table->boolean('is_featured')->default(false)->after('verse_text');
            $table->index('is_featured');
        });

        if (DB::table('bible_verses')->count() > 0 && ! DB::table('bible_verses')->where('is_featured', true)->exists()) {
            $latestBibleVerseId = DB::table('bible_verses')
                ->orderByDesc('id')
                ->value('id');

            if ($latestBibleVerseId !== null) {
                DB::table('bible_verses')
                    ->where('id', $latestBibleVerseId)
                    ->update(['is_featured' => true]);
            }
        }
    }

    public function down(): void
    {
        Schema::table('bible_verses', function (Blueprint $table) {
            $table->dropIndex(['is_featured']);
            $table->dropColumn('is_featured');
        });
    }
};
