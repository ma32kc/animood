<?php

declare(strict_types=1);

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Feature;
use App\Models\SubscriptionPlan;

class SubscriptionSeeder extends Seeder
{
    public function run(): void
    {
        // Тарифы
        $free = SubscriptionPlan::updateOrCreate(
            ['code' => 'free'],
            [
                'name' => 'Free',
                'description' => 'Базовые функции AniMood',
                'price' => 0,
                'is_active' => true,
            ]
        );

        $premium = SubscriptionPlan::updateOrCreate(
            ['code' => 'premium'],
            [
                'name' => 'Premium',
                'description' => 'Темы, аватары, аналитика и больше эмоций',
                'price' => 250,
                'is_active' => true,
            ]
        );

        // Фичи
        $features = [
            'custom_theme' => 'Кастомные темы',
            'advanced_analytics' => 'Расширенная аналитика',
            'premium_avatars' => 'Эксклюзивные аватары',
            'profile_backgrounds' => 'Фоны профиля',
            'emoji_pack_1' => 'Набор эмоций №1',
        ];

        $featureIds = [];

        foreach ($features as $code => $name) {
            $feature = Feature::updateOrCreate(
                ['code' => $code],
                ['name' => $name]
            );
            $featureIds[] = $feature->id;
        }

        // Привязка всех фич к Premium
        $premium->features()->sync($featureIds);
    }
}
