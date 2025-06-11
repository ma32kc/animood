<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class EpisodeLog extends Model
{
    protected $table = 'episode_logs';

    protected $fillable = [
        'user_id',
        'anime_id',
        'episode_number',
        'mood',
        'text',
        'ai_response',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function anime()
    {
        return $this->belongsTo(Anime::class);
    }
}
