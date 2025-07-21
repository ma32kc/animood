<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\CustomizationItem;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class CustomizationItemSeeder extends Seeder
{
    public function run(): void
    {
        $items = [
            'avatar' => ['Chibi Hero', 'Cyber Samurai', 'Mystic Fox'],
            'frame' => ['Gold Frame', 'Neon Glow', 'Cherry Blossom'],
            'cover' => ['Sunset Overdrive', 'Rainy Tokyo', 'Starry Night'],
            'sticker' => ['UwU Cat', 'Angry Shiba', 'Sakura Explosion'],
            'status' => ['Меланхолик', 'Искатель приключений', 'Вечно сонный'],
            'skin' => ['Dark Sakura UI', 'Retro Pixel', 'Light Breeze'],
        ];

        foreach ($items as $type => $names) {
            foreach ($names as $name) {
                CustomizationItem::updateOrCreate([
                    'code' => Str::slug($type.'-'.$name),
                ], [
                    'name' => $name,
                    'type' => $type,
                    'preview_url' => null, // Можно подставить фейковую ссылку, если нужно
                    'price' => 0,
                ]);
            }
        }
    }
}
