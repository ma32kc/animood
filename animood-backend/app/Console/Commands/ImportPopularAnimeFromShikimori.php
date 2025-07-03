<?php

declare(strict_types=1);

namespace App\Console\Commands;

use App\Services\ShikimoriApiService;
use App\Services\AnimeImportService;
use Illuminate\Console\Command;

class ImportPopularAnimeFromShikimori extends Command
{
    protected $signature = 'anime:import-popular {--pages=1 : Number of pages to import (50 anime per page)}';

    protected $description = 'Import popular anime from Shikimori API and store/update them locally';

    public function __construct(
        protected ShikimoriApiService $shikimoriApiService,
        protected AnimeImportService $animeImportService
    ) {
        parent::__construct();
    }

    public function handle(): int
    {
        $this->info('Importing popular anime from Shikimori...');

        $pages = (int) $this->option('pages');

        for ($page = 1; $page <= $pages; $page++) {
            try {
                $this->info("Fetching page {$page}...");

                $popularAnime = $this->shikimoriApiService->getPopularAnimePage($page);

                foreach ($popularAnime as $animeData) {
                    try {
                        // Используем сервис для импорта по ID
                        $anime = $this->animeImportService->import($animeData['id']);
                        $this->info("Imported/Updated: {$anime->title} (ID: {$anime->id})");
                    } catch (\Throwable $e) {
                        $this->error("Failed to import anime ID {$animeData['id']}: {$e->getMessage()}");
                    }
                }
            } catch (\Throwable $e) {
                $this->error("Failed to fetch page {$page}: {$e->getMessage()}");
            }
        }

        $this->info('Import complete!');

        return Command::SUCCESS;
    }
}
