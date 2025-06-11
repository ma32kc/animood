<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Anime extends Model
{
    protected $table = 'anime';

    protected $fillable = [
        'title',
        'image',
        'title_ru',
        'description',
        'title_en',
        'title_jp',
        'episodes',
        'aired_on',
        'rating',
        'status',
        'score',
        'shikimori_id',
    ];

    public function episodeLogs()
    {
        return $this->hasMany(EpisodeLog::class);
    }

}
