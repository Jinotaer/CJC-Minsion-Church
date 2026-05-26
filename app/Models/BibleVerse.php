<?php

namespace App\Models;

use App\Models\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class BibleVerse extends Model
{
    use HasUuids;

    protected $fillable = [
        'uuid',
        'book',
        'chapter',
        'verse',
        'verse_text',
        'is_featured',
    ];

    protected function casts(): array
    {
        return [
            'is_featured' => 'boolean',
        ];
    }

    public function getRouteKeyName(): string
    {
        return 'uuid';
    }
}
