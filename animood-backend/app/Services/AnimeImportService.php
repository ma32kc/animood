<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\Anime;
use App\Services\ShikimoriApiService;

class AnimeImportService
{
    public function __construct(
        protected ShikimoriApiService $shikimoriApiService
    ) {}

    public function import(int $shikimoriId): Anime
    {
        $data = $this->shikimoriApiService->getAnime($shikimoriId);

        // Парсим image.original → убираем "?..."
        $imageUrl = isset($data['image']['original'])
            ? 'https://shikimori.one' . explode('?', $data['image']['original'])[0]
            : null;

        $anime = Anime::updateOrCreate(
            ['shikimori_id' => $shikimoriId],
            [
                'title'        => $data['name'] ?? '',
                'title_en'     => $data['english'][0] ?? '',
                'title_jp'     => $data['japanese'][0] ?? '',
                'title_ru'     => $data['russian'] ?? '',
                'description'  => $data['description'] ?? '',

                'image'        => $imageUrl,

                'episodes'     => $data['episodes'] ?? null,
                'aired_on'     => $data['aired_on'] ?? null,

                'status'       => $data['status'] ?? null,
                'rating'       => $data['rating'] ?? null,
                'score'        => $data['score'] ?? null,
            ]
        );

        return $anime;
    }
}
