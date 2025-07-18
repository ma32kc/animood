<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class AiLog extends Model
{
    protected $fillable = [
        'user_id',
        'episode_log_id',
        'mood',
        'input_text',
        'ai_response',

        'recommended_anime_1_id',
        'recommended_anime_1_title',

        'recommended_anime_2_id',
        'recommended_anime_2_title',

        'recommended_anime_3_id',
        'recommended_anime_3_title',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function episodeLog(): BelongsTo
    {
        return $this->belongsTo(EpisodeLog::class);
    }

    public function recommendedAnime1(): BelongsTo
    {
        return $this->belongsTo(Anime::class, 'recommended_anime_1_id');
    }

    public function recommendedAnime2(): BelongsTo
    {
        return $this->belongsTo(Anime::class, 'recommended_anime_2_id');
    }

    public function recommendedAnime3(): BelongsTo
    {
        return $this->belongsTo(Anime::class, 'recommended_anime_3_id');
    }
}
