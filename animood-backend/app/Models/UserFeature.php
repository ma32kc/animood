<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class UserFeature extends Model
{
    protected $fillable = ['user_id', 'feature_id', 'expires_at'];

    public function feature(): BelongsTo
    {
        return $this->belongsTo(Feature::class);
    }
}