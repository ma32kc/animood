<?php

declare(strict_types=1);

namespace App\Console\Commands;

use App\Models\Anime;
use App\Services\ShikimoriApiService;
use Illuminate\Console\Command;

class SyncShikimoriAnime extends Command
{
    protected $signature = 'anime:sync-shikimori';

    protected $description = 'Sync anime data (score, status, episodes) from Shikimori';

    public function __construct(
        protected ShikimoriApiService $shikimoriApiService
    ) {
        parent::__construct();
    }

    public function handle(): int
    {
        $this->info('Syncing anime from Shikimori...');

        $animes = Anime::whereNotNull('shikimori_id')->get();

        foreach ($animes as $anime) {
            try {
                $data = $this->shikimoriApiService->getAnime($anime->shikimori_id);

                $anime->update([
                    'description' => $data['description'] ?? $anime->description,
                    'score' => $data['score'] ?? $anime->score,
                    'status' => $data['status'] ?? $anime->status,
                    'episodes' => $data['episodes'] ?? $anime->episodes,
                ]);

                $this->info("Updated: {$anime->title} (ID: {$anime->id})");
            } catch (\Throwable $e) {
                $this->error("Failed to update anime ID {$anime->id}: ".$e->getMessage());
            }
        }

        $this->info('Sync complete!');

        return Command::SUCCESS;
    }
}
