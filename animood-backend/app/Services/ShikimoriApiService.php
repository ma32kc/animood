<?php

declare(strict_types=1);

namespace App\Services;

use Illuminate\Support\Facades\Http;

class ShikimoriApiService
{
    protected string $apiUrl;

    public function __construct()
    {
        $this->apiUrl = config('services.shikimori.url', 'https://shikimori.one/api');
    }

    public function searchAnime(string $query, int $limit = 10): array
    {
        $response = Http::get("{$this->apiUrl}/animes", [
            'search' => $query,
            'limit' => $limit,
        ]);

        return $response->json();
    }

    public function getAnime(int $id): array
    {
        $response = Http::get("{$this->apiUrl}/animes/{$id}");

        return $response->json();
    }

    public function getPopularAnimePage(int $page = 1): array
    {
        $response = Http::get("{$this->apiUrl}/animes", [
            'order' => 'popularity',
            'limit' => 50,
            'page' => $page,
        ]);

        if (! $response->successful()) {
            throw new \RuntimeException("Shikimori API error: {$response->status()} - {$response->body()}");
        }

        return $response->json();
    }

}
