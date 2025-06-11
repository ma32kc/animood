<?php

declare(strict_types=1);

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Anime;

class AnimeSeeder extends Seeder
{
    public function run(): void
    {
        $animes = [
            [
                'title' => 'Your Name',
                'image' => 'https://upload.wikimedia.org/wikipedia/en/0/0b/Your_Name_poster.png',
                'description' => 'A beautifully animated story of two strangers linked by fate.',
            ],
            [
                'title' => 'Attack on Titan',
                'image' => 'https://upload.wikimedia.org/wikipedia/en/7/7e/Shingeki_no_Kyojin_manga_volume_1.jpg',
                'description' => 'Humanity fights for survival against monstrous Titans.',
            ],
            [
                'title' => 'Naruto',
                'image' => 'https://upload.wikimedia.org/wikipedia/en/9/94/NarutoCoverTankobon1.jpg',
                'description' => 'A young ninja striving to become the strongest and protect his friends.',
            ],
            [
                'title' => 'A Silent Voice',
                'image' => 'https://upload.wikimedia.org/wikipedia/en/7/7f/A_Silent_Voice_Film_Poster.jpg',
                'description' => 'A touching story about bullying, redemption, and forgiveness.',
            ],
            [
                'title' => '5 Centimeters per Second',
                'image' => 'https://upload.wikimedia.org/wikipedia/en/7/72/Byousoku_5_Centimeter_film_poster.jpg',
                'description' => 'A melancholic portrayal of young love and growing apart.',
            ],
        ];

        foreach ($animes as $anime) {
            Anime::firstOrCreate(['title' => $anime['title']], $anime);
        }
    }
}
