<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Http\Resources\AiLogResource;
use App\Http\Resources\AiLogResourceCollection;
use App\Http\Resources\RecommendationResponseResource;
use App\Models\AiLog;
use App\Models\Anime;
use App\Models\EpisodeLog;
use Illuminate\Support\Facades\Auth;
use OpenAI\Laravel\Facades\OpenAI;

/**
 * @OA\Tag(
 *     name="Recommendations",
 *     description="AI-based anime recommendations"
 * )
 */
class RecommendationsController extends Controller
{
    /**
     * @OA\Post(
     *     path="/api/recommendations/generate/{id}",
     *     operationId="generateRecommendations",
     *     summary="Generate anime recommendations based on mood and feedback",
     *     description="Returns a list of 3 anime recommendations based on user's mood and feedback for an anime",
     *     tags={"Recommendations"},
     *     security={{"sanctum":{}}},
     *     @OA\Parameter(
     *         name="id",
     *         in="path",
     *         required=true,
     *         description="EpisodeLog ID",
     *         @OA\Schema(type="integer", example=1)
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Recommendations generated",
     *         @OA\JsonContent(ref="#/components/schemas/RecommendationResponseResource")
     *     ),
     *     @OA\Response(
     *         response=403,
     *         description="Forbidden"
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="EpisodeLog not found"
     *     )
     * )
     */
    public function generate(EpisodeLog $episodeLog): RecommendationResponseResource
    {
        if ($episodeLog->user_id !== Auth::id()) {
            abort(403, 'Forbidden');
        }

        $anime = $episodeLog->anime;
        $mood = $episodeLog->mood;
        $text = $episodeLog->text;

        $prompt = <<<PROMPT
Ты — рекомендательная система аниме на основе эмоций.

Пользователь посмотрел аниме "{$anime->title}" и оставил такой отзыв (с эмоциональным тоном "{$mood}"):

"{$text}"

Порекомендуй 3 других аниме, которые могли бы подойти пользователю по настроению. Используй короткий формат списка:

- Аниме 1
- Аниме 2
- Аниме 3

Не пиши пояснений, только список.
PROMPT;

        $response = OpenAI::chat()->create([
            'model' => 'o4-mini',
            'messages' => [
                ['role' => 'system', 'content' => 'Ты помощник по рекомендациям аниме.'],
                ['role' => 'user', 'content' => $prompt],
            ],
        ]);

        $aiContent = $response->choices[0]->message->content ?? '';
        $lines = preg_split('/\r\n|\r|\n/', trim($aiContent));
        $recommendations = [];

        foreach ($lines as $line) {
            if (preg_match('/^- (.+)/', $line, $matches)) {
                $recommendations[] = trim($matches[1]);
            }
        }

        $recommendedIds = [];
        $recommendedTitles = [];

        foreach ($recommendations as $recTitle) {
            $foundAnime = null;
            $recTitleLower = mb_strtolower($recTitle);
            $recTitleNormalized = preg_replace('/[^a-z0-9]/u', '', $recTitleLower);

            // Шаг 1: Полное совпадение
            $foundAnime = Anime::where(function ($query) use ($recTitle) {
                $query->where('title', $recTitle)
                    ->orWhere('title_ru', $recTitle)
                    ->orWhere('title_en', $recTitle)
                    ->orWhere('title_jp', $recTitle);
            })->first();

            // Шаг 2: Совпадение в нижнем регистре
            if (! $foundAnime) {
                $foundAnime = Anime::where(function ($query) use ($recTitleLower) {
                    $query->whereRaw('LOWER(title) = ?', [$recTitleLower])
                        ->orWhereRaw('LOWER(title_ru) = ?', [$recTitleLower])
                        ->orWhereRaw('LOWER(title_en) = ?', [$recTitleLower])
                        ->orWhereRaw('LOWER(title_jp) = ?', [$recTitleLower]);
                })->first();
            }

            // Шаг 3: LIKE-поиск
            if (! $foundAnime) {
                $foundAnime = Anime::where(function ($query) use ($recTitleLower) {
                    $query->whereRaw('LOWER(title) LIKE ?', ["%$recTitleLower%"])
                        ->orWhereRaw('LOWER(title_ru) LIKE ?', ["%$recTitleLower%"])
                        ->orWhereRaw('LOWER(title_en) LIKE ?', ["%$recTitleLower%"])
                        ->orWhereRaw('LOWER(title_jp) LIKE ?', ["%$recTitleLower%"]);
                })->first();
            }

            // Шаг 4: Нормализация (убрать все символы кроме a-z0-9)
            if (! $foundAnime) {
                $foundAnime = Anime::where(function ($query) use ($recTitleNormalized) {
                    $query->whereRaw("REPLACE(REPLACE(REPLACE(LOWER(title), ' ', ''), '-', ''), '_', '') = ?", [$recTitleNormalized])
                        ->orWhereRaw("REPLACE(REPLACE(REPLACE(LOWER(title_ru), ' ', ''), '-', ''), '_', '') = ?", [$recTitleNormalized])
                        ->orWhereRaw("REPLACE(REPLACE(REPLACE(LOWER(title_en), ' ', ''), '-', ''), '_', '') = ?", [$recTitleNormalized])
                        ->orWhereRaw("REPLACE(REPLACE(REPLACE(LOWER(title_jp), ' ', ''), '-', ''), '_', '') = ?", [$recTitleNormalized]);
                })->first();
            }

            // Шаг 5: Усечение строки
            if (! $foundAnime) {
                for ($i = mb_strlen($recTitle); $i > 3; $i--) {
                    $short = mb_substr($recTitleLower, 0, $i);
                    $foundAnime = Anime::where(function ($query) use ($short) {
                        $query->whereRaw('LOWER(title) LIKE ?', ["$short%"])
                            ->orWhereRaw('LOWER(title_ru) LIKE ?', ["$short%"])
                            ->orWhereRaw('LOWER(title_en) LIKE ?', ["$short%"])
                            ->orWhereRaw('LOWER(title_jp) LIKE ?', ["$short%"]);
                    })->first();

                    if ($foundAnime) {
                        break;
                    }
                }
            }

            // Добавление результата
            if ($foundAnime) {
                $recommendedIds[] = $foundAnime->id;
                $recommendedTitles[] = $foundAnime->title;
            } else {
                $recommendedIds[] = null;
                $recommendedTitles[] = $recTitle;
            }
        }

        AiLog::create([
            'user_id' => Auth::id(),
            'episode_log_id' => $episodeLog->id,
            'mood' => $mood,
            'input_text' => $text,
            'ai_response' => $aiContent,

            'recommended_anime_1_id' => $recommendedIds[0] ?? null,
            'recommended_anime_1_title' => $recommendedTitles[0] ?? null,

            'recommended_anime_2_id' => $recommendedIds[1] ?? null,
            'recommended_anime_2_title' => $recommendedTitles[1] ?? null,

            'recommended_anime_3_id' => $recommendedIds[2] ?? null,
            'recommended_anime_3_title' => $recommendedTitles[2] ?? null,
        ]);

        return new RecommendationResponseResource([
            'recommendations' => $recommendations,
            'raw_response' => $aiContent,
        ]);
    }

    /**
     * @OA\Get(
     *     path="/api/recommendations/history",
     *     operationId="getRecommendationsHistory",
     *     summary="Get recommendations history",
     *     description="Returns history of AI recommendations for the user",
     *     tags={"Recommendations"},
     *     security={{"sanctum":{}}},
     *     @OA\Response(
     *         response=200,
     *         description="Recommendations history",
     *         @OA\JsonContent(
     *             type="array",
     *             @OA\Items(ref="#/components/schemas/AiLogResource")
     *         )
     *     )
     * )
     */
    public function history()
    {
        $aiLogs = AiLog::with([
            'episodeLog.anime',
            'recommendedAnime1',
            'recommendedAnime2',
            'recommendedAnime3',
        ])
            ->where('user_id', Auth::id())
            ->orderByDesc('created_at')
            ->get();

        return new AiLogResourceCollection($aiLogs);
    }

    /**
     * @OA\Delete(
     *     path="/api/ai-logs/{id}",
     *     operationId="deleteAiLog",
     *     summary="Delete AI log (recommendation)",
     *     description="Deletes an AI log (recommendation) for the authenticated user",
     *     tags={"Recommendations"},
     *     security={{"sanctum":{}}},
     *     @OA\Parameter(
     *         name="id",
     *         in="path",
     *         required=true,
     *         description="AiLog ID",
     *         @OA\Schema(type="integer", example=1)
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="AI log deleted",
     *         @OA\JsonContent(
     *             @OA\Property(property="message", type="string", example="Deleted")
     *         )
     *     ),
     *     @OA\Response(
     *         response=403,
     *         description="Forbidden"
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="AI log not found"
     *     )
     * )
     */
    public function destroy(AiLog $aiLog)
    {
        if ($aiLog->user_id !== Auth::id()) {
            abort(403, 'Forbidden');
        }

        $aiLog->delete();

        return response()->json([
            'message' => 'Deleted',
        ]);
    }
}
