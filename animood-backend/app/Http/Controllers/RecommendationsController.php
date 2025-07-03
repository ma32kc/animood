<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Http\Requests\Recommendations\GenerateRecommendationRequest;
use App\Http\Resources\AiLogResource;
use App\Http\Resources\AiLogResourceCollection;
use App\Http\Resources\RecommendationResponseResource;
use App\Models\AiLog;
use App\Models\Anime;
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
     *     path="/api/recommendations/generate",
     *     operationId="generateRecommendations",
     *     summary="Generate anime recommendations based on mood and feedback",
     *     description="Returns a list of 3 anime recommendations based on user's mood and feedback for an anime",
     *     tags={"Recommendations"},
     *     security={{"sanctum":{}}},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(ref="#/components/schemas/GenerateRecommendationRequest")
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Recommendations generated",
     *         @OA\JsonContent(ref="#/components/schemas/RecommendationResponseResource")
     *     ),
     *     @OA\Response(
     *         response=422,
     *         description="Validation error"
     *     )
     * )
     */
    public function generate(GenerateRecommendationRequest $request): RecommendationResponseResource
    {
        $anime = Anime::findOrFail($request->anime_id);
        $mood = $request->mood;
        $text = $request->text;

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
            'temperature' => 0.7,
            'max_tokens' => 300,
        ]);

        $aiContent = $response->choices[0]->message->content ?? '';

        $lines = preg_split('/\r\n|\r|\n/', trim($aiContent));
        $recommendations = [];

        foreach ($lines as $line) {
            if (preg_match('/^- (.+)/', $line, $matches)) {
                $recommendations[] = trim($matches[1]);
            }
        }

        AiLog::create([
            'user_id' => Auth::id(),
            'anime_id' => $anime->id,
            'mood' => $mood,
            'input_text' => $text,
            'ai_response' => $aiContent,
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
        $aiLogs = AiLog::with('anime')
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
        // Проверяем авторство
        if ($aiLog->user_id !== Auth::id()) {
            abort(403, 'Forbidden');
        }

        $aiLog->delete();

        return response()->json([
            'message' => 'Deleted',
        ]);
    }

    /**
     * @OA\Post(
     *     path="/api/recommendations/re-run/{id}",
     *     operationId="reRunRecommendation",
     *     summary="Re-run AI recommendation",
     *     description="Re-generates recommendations based on existing AiLog",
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
     *         description="New recommendations",
     *         @OA\JsonContent(ref="#/components/schemas/RecommendationResponseResource")
     *     ),
     *     @OA\Response(
     *         response=403,
     *         description="Forbidden"
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="AiLog not found"
     *     )
     * )
     */
    public function reRun(AiLog $aiLog): RecommendationResponseResource
    {
        // Проверяем авторство
        if ($aiLog->user_id !== Auth::id()) {
            abort(403, 'Forbidden');
        }

        $anime = $aiLog->anime;
        $mood = $aiLog->mood;
        $text = $aiLog->input_text;

        // Формируем prompt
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
            'temperature' => 0.7,
            'max_tokens' => 300,
        ]);

        $aiContent = $response->choices[0]->message->content ?? '';

        // Преобразуем ответ в массив
        $lines = preg_split('/\r\n|\r|\n/', trim($aiContent));
        $recommendations = [];

        foreach ($lines as $line) {
            if (preg_match('/^- (.+)/', $line, $matches)) {
                $recommendations[] = trim($matches[1]);
            }
        }

        // Сохраняем новый AiLog
        $newAiLog = AiLog::create([
            'user_id' => Auth::id(),
            'anime_id' => $anime->id,
            'mood' => $mood,
            'input_text' => $text,
            'ai_response' => $aiContent,
        ]);

        return new RecommendationResponseResource([
            'recommendations' => $recommendations,
            'raw_response' => $aiContent,
        ]);
    }


}
