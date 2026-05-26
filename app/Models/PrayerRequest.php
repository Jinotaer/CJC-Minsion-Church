<?php

namespace App\Models;

use App\Models\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class PrayerRequest extends Model
{
    use HasUuids;

    protected $fillable = [
        'uuid',
        'name',
        'request',
    ];

    public function getRouteKeyName(): string
    {
        return 'uuid';
    }

}
