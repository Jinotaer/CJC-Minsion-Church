<?php

namespace App\Models;

use App\Models\Concerns\HasUuids;
use Database\Factories\MinistryFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;

class Ministry extends Model
{
    /** @use HasFactory<MinistryFactory> */
    use HasFactory, HasUuids, SoftDeletes;

    protected $fillable = [
        'uuid',
        'leader_id',
        'name',
        'description',
        'image',
        'schedule',
        'status',
    ];

    public function getRouteKeyName(): string
    {
        return 'uuid';
    }

    public function leader()
    {
        return $this->belongsTo(User::class, 'leader_id');
    }

    public function isActive(): bool
    {
        return $this->status === 'active';
    }
}
