<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Http\Resources\ProfileSummaryResource;
use App\Http\Resources\EmotionsStatsResponseResource;
use App\Models\Anime;
use App\Models\EpisodeLog;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use OpenAI\Laravel\Facades\OpenAI;

/**
 * @OA\Tag(
 *     name="Profile",
 *     description="User profile analytics"
 * )
 */
class ProfileController extends Controller
{
    /**
     * @OA\Get(
     *     path="/api/profile/summary",
     *     summary="Get anime personality summary",
     *     description="Returns an AI-generated personality summary based on user mood logs",
     *     tags={"Profile"},
     *     security={{"sanctum":{}}},
     *     @OA\Response(
     *         response=200,
     *         description="Profile summary",
     *         @OA\JsonContent(ref="#/components/schemas/ProfileSummaryResource")
     *     )
     * )
     */
    public function summary(): ProfileSummaryResource
    {
        $userId = Auth::id();

        $moods = DB::table('episode_logs')
            ->select('mood', DB::raw('COUNT(*) as count'))
            ->where('user_id', $userId)
            ->groupBy('mood')
            ->orderByDesc('count')
            ->get();

        $moodSummary = $moods->map(fn ($m) => "{$m->mood}: {$m->count}")->implode(', ');

        $prompt = <<<PROMPT
Ты — психолог-анимешник. 

Вот как распределились эмоции пользователя по его логам:

{$moodSummary}

На основе этого опиши кратко его "аниме личность" в 1-2 предложениях. Пример формата: "Ты — 70% меланхолик, 30% романтик. Ты любишь глубокие, трогательные истории."

Не добавляй лишних пояснений — только фраза профиля.
PROMPT;

        $response = OpenAI::chat()->create([
            'model' => 'gpt-4o',
            'messages' => [
                ['role' => 'system', 'content' => 'Ты помощник по анализу аниме профиля.'],
                ['role' => 'user', 'content' => $prompt],
            ],
            'temperature' => 0.7,
            'max_tokens' => 200,
        ]);

        $summary = $response->choices[0]->message->content ?? '';

        return new ProfileSummaryResource([
            'summary' => $summary,
            'mood_stats' => $moods,
        ]);
    }

    /**
     * @OA\Get(
     *     path="/api/profile/emotions-stats",
     *     summary="Get emotions statistics",
     *     description="Returns statistics of user emotions",
     *     tags={"Profile"},
     *     security={{"sanctum":{}}},
     *     @OA\Response(
     *         response=200,
     *         description="Emotions statistics",
     *         @OA\JsonContent(ref="#/components/schemas/EmotionsStatsResponseResource")
     *     )
     * )
     */
    public function emotionsStats(): EmotionsStatsResponseResource
    {
        $userId = Auth::id();

        $total = EpisodeLog::where('user_id', $userId)->count();

        if ($total === 0) {
            return new EmotionsStatsResponseResource([
                'data' => [],
                'total' => 0,
            ]);
        }

        $moods = EpisodeLog::where('user_id', $userId)
            ->select('mood', DB::raw('COUNT(*) as count'))
            ->groupBy('mood')
            ->orderByDesc('count')
            ->get();

        $data = $moods->map(function ($mood) use ($total) {
            return [
                'mood' => $mood->mood,
                'count' => $mood->count,
                'percentage' => round(($mood->count / $total) * 100, 1),
            ];
        });

        return new EmotionsStatsResponseResource([
            'data' => $data,
            'total' => $total,
        ]);
    }

    /**
     * @OA\Get(
     *     path="/api/profile/top-anime",
     *     summary="Get top anime by mood",
     *     description="Returns top anime for each mood based on user episode logs",
     *     tags={"Profile"},
     *     security={{"sanctum":{}}},
     *     @OA\Response(
     *         response=200,
     *         description="Top anime by mood",
     *         @OA\JsonContent(
     *             type="array",
     *             @OA\Items(
     *                 type="object",
     *                 @OA\Property(property="mood", type="string", example="Happy"),
     *                 @OA\Property(
     *                     property="anime",
     *                     type="array",
     *                     @OA\Items(
     *                         type="object",
     *                         @OA\Property(property="id", type="integer", example=1),
     *                         @OA\Property(property="title", type="string", example="Naruto"),
     *                         @OA\Property(property="image", type="string", example="https://shikimori.one/system/animes/original/20.jpg")
     *                     )
     *                 )
     *             )
     *         )
     *     )
     * )
     */
    public function topAnime()
    {
        $userId = Auth::id();

        // Получаем moods
        $moods = DB::table('episode_logs')
            ->where('user_id', $userId)
            ->select('mood')
            ->groupBy('mood')
            ->pluck('mood');

        $result = [];

        foreach ($moods as $mood) {
            // Для каждого mood → топ 3 anime_id
            $topAnimeIds = DB::table('episode_logs')
                ->where('user_id', $userId)
                ->where('mood', $mood)
                ->select('anime_id', DB::raw('COUNT(*) as count'))
                ->groupBy('anime_id')
                ->orderByDesc('count')
                ->limit(3)
                ->pluck('anime_id');

            // Загружаем anime
            $animes = Anime::whereIn('id', $topAnimeIds)->get()->map(function (Anime $anime) {
                return [
                    'id' => $anime->id,
                    'title' => $anime->title,
                    'image' => $anime->image,
                ];
            });

            $result[] = [
                'mood' => $mood,
                'anime' => $animes,
            ];
        }

        return response()->json($result);
    }

}
