<?php

namespace App\Models\Concerns;

use Illuminate\Database\Eloquent\Concerns\HasUuids as LaravelHasUuids;

trait HasUuids
{
    use LaravelHasUuids;

    public function uniqueIds(): array
    {
        return ['uuid'];
    }
}
