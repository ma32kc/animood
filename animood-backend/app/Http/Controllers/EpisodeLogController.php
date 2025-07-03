<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Http\Requests\EpisodeLog\StoreEpisodeLogRequest;
use App\Http\Requests\EpisodeLog\UpdateEpisodeLogRequest;
use App\Http\Resources\EpisodeLogResource;
use App\Http\Resources\EpisodeLogResourceCollection;
use App\Models\EpisodeLog;
use Illuminate\Support\Facades\Auth;
use Illuminate\Foundation\Auth\Access\AuthorizesRequests;
use Str;

/**
 * @OA\Tag(
 *     name="Episode Logs",
 *     description="User episode logs"
 * )
 */
class EpisodeLogController extends Controller
{
    use AuthorizesRequests;

    /**
     * @OA\Get(
     *     path="/api/episode-logs",
     *     operationId="getEpisodeLogs",
     *     summary="Get episode logs of current user",
     *     description="Returns a list of episode logs for the authenticated user",
     *     tags={"Episode Logs"},
     *     security={{"sanctum":{}}},
     *     @OA\Response(
     *         response=200,
     *         description="List of episode logs",
     *         @OA\JsonContent(
     *             type="array",
     *             @OA\Items(ref="#/components/schemas/EpisodeLogResource")
     *         )
     *     )
     * )
     */
    public function index()
    {
        $logs = EpisodeLog::with('anime')->where('user_id', Auth::id())->orderByDesc('created_at')->get();

        return new EpisodeLogResourceCollection($logs);
    }

    /**
     * @OA\Post(
     *     path="/api/episode-logs",
     *     operationId="createEpisodeLog",
     *     summary="Create new episode log",
     *     description="Creates a new episode log for the authenticated user",
     *     tags={"Episode Logs"},
     *     security={{"sanctum":{}}},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(ref="#/components/schemas/StoreEpisodeLogRequest")
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Episode log created",
     *         @OA\JsonContent(ref="#/components/schemas/EpisodeLogResource")
     *     ),
     *     @OA\Response(
     *         response=422,
     *         description="Validation error"
     *     )
     * )
     */
    public function store(StoreEpisodeLogRequest $request): EpisodeLogResource
    {
        $log = EpisodeLog::create([
            'user_id' => Auth::id(),
            'anime_id' => $request->anime_id,
            'episode_number' => $request->episode_number,
            'mood' => Str::lower($request->mood),
            'text' => $request->text,
        ]);

        return new EpisodeLogResource($log->load('anime'));
    }

    /**
     * @OA\Get(
     *     path="/api/episode-logs/{id}",
     *     operationId="getEpisodeLogDetails",
     *     summary="Get episode log details",
     *     description="Returns details of a specific episode log",
     *     tags={"Episode Logs"},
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
     *         description="Episode log details",
     *         @OA\JsonContent(ref="#/components/schemas/EpisodeLogResource")
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="Episode log not found"
     *     )
     * )
     */
    public function show(EpisodeLog $episodeLog): EpisodeLogResource
    {
        $this->authorize('view', $episodeLog);

        return new EpisodeLogResource($episodeLog->load('anime'));
    }

    /**
     * @OA\Put(
     *     path="/api/episode-logs/{id}",
     *     operationId="updateEpisodeLog",
     *     summary="Update episode log",
     *     description="Updates an episode log",
     *     tags={"Episode Logs"},
     *     security={{"sanctum":{}}},
     *     @OA\Parameter(
     *         name="id",
     *         in="path",
     *         required=true,
     *         description="EpisodeLog ID",
     *         @OA\Schema(type="integer", example=1)
     *     ),
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(ref="#/components/schemas/UpdateEpisodeLogRequest")
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Episode log updated",
     *         @OA\JsonContent(ref="#/components/schemas/EpisodeLogResource")
     *     )
     * )
     */
    public function update(UpdateEpisodeLogRequest $request, EpisodeLog $episodeLog): EpisodeLogResource
    {
        $this->authorize('update', $episodeLog);

        $episodeLog->update($request->only(['mood', 'text']));

        return new EpisodeLogResource($episodeLog->load('anime'));
    }

    /**
     * @OA\Delete(
     *     path="/api/episode-logs/{id}",
     *     operationId="deleteEpisodeLog",
     *     summary="Delete episode log",
     *     description="Deletes an episode log",
     *     tags={"Episode Logs"},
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
     *         description="Episode log deleted",
     *         @OA\JsonContent(
     *             @OA\Property(property="message", type="string", example="Deleted")
     *         )
     *     )
     * )
     */
    public function destroy(EpisodeLog $episodeLog)
    {
        $this->authorize('delete', $episodeLog);

        $episodeLog->delete();

        return response()->json(['message' => 'Deleted']);
    }

    /**
     * @OA\Post(
     *     path="/api/episode-logs/{id}/analyze",
     *     operationId="analyzeEpisodeLog",
     *     summary="Analyze episode log with AI",
     *     description="Generates AI comment for the given episode log",
     *     tags={"Episode Logs"},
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
     *         description="AI comment generated",
     *         @OA\JsonContent(
     *             @OA\Property(property="ai_comment", type="string", example="Звучит, как очень яркий и вдохновляющий эпизод!")
     *         )
     *     )
     * )
     */
    public function analyze(EpisodeLog $episodeLog)
    {
        $this->authorize('update', $episodeLog); // Можно update использовать для analyze

        $prompt = <<<PROMPT
Ты — эмоциональный аналитик аниме.

Вот отзыв пользователя на эпизод:

"{$episodeLog->text}"

Основное настроение: "{$episodeLog->mood}".

Напиши краткий комментарий (1-2 предложения), отражающий эмоциональный отклик и настроение отзыва. Говори как будто ты собеседник.

Не пиши лишних пояснений — только фраза комментария.
PROMPT;

        $response = \OpenAI\Laravel\Facades\OpenAI::chat()->create([
            'model' => 'o4-mini',
            'messages' => [
                ['role' => 'system', 'content' => 'Ты помощник по эмоциональному анализу аниме отзывов.'],
                ['role' => 'user', 'content' => $prompt],
            ],
            'temperature' => 0.7,
            'max_tokens' => 200,
        ]);

        $aiComment = $response->choices[0]->message->content ?? '';

        // Сохраняем
        $episodeLog->ai_response = $aiComment;
        $episodeLog->save();

        return response()->json([
            'ai_response' => $aiComment,
        ]);
    }

}
