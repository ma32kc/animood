<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class UserSetting extends Model
{
    protected $fillable = ['user_id', 'theme', 'avatar', 'mood_emoji', 'language'];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
