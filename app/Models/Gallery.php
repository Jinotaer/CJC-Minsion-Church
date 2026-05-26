<?php

namespace App\Models;

use App\Models\Concerns\HasUuids;
use Database\Factories\GalleryFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;

class Gallery extends Model
{
    /** @use HasFactory<GalleryFactory> */
    use HasFactory, HasUuids, SoftDeletes;

    protected $fillable = [
        'uuid',
        'created_by',
        'title',
        'description',
        'cover_image',
        'status',
    ];

    public function getRouteKeyName(): string
    {
        return 'uuid';
    }

    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function images()
    {
        return $this->hasMany(GalleryImage::class);
    }

    public function isActive(): bool
    {
        return $this->status === 'active';
    }
}
