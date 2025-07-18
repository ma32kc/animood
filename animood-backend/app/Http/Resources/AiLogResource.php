<?php

declare(strict_types=1);

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @OA\Schema(
 *     schema="AiLogResource",
 *     type="object",
 *     required={"id","episode_log","mood","input_text","recommendations","created_at"},
 *     @OA\Property(property="id", type="integer", example=1),
 *     @OA\Property(property="episode_log", ref="#/components/schemas/EpisodeLogResource"),
 *     @OA\Property(property="mood", type="string", example="happy"),
 *     @OA\Property(property="input_text", type="string", example="This episode was amazing!"),
 *     @OA\Property(
 *         property="recommendations",
 *         type="array",
 *         @OA\Items(
 *             oneOf={
 *                 @OA\Schema(ref="#/components/schemas/AnimeResource"),
 *                 @OA\Schema(type="object", @OA\Property(property="title", type="string"))
 *             }
 *         )
 *     ),
 *     @OA\Property(property="created_at", type="string", format="date-time", example="2025-06-11T18:00:00")
 * )
 */
class AiLogResource extends JsonResource
{
    public static $wrap = null;

    /**
     * @param Request $request
     * @return array<string, mixed>
     */
    public function toArray($request): array
    {
        return [
            'id' => $this->id,

            // Исходный лог эпизода, через который генерировалась рекомендация
            'episode_log' => new EpisodeLogResource($this->whenLoaded('episodeLog')),

            'mood' => $this->mood,
            'input_text' => $this->input_text,

            'recommendations' => [
                $this->recommendedAnime1
                ? new AnimeResource($this->recommendedAnime1)
                : ['title' => $this->recommended_anime_1_title],

                $this->recommendedAnime2
                ? new AnimeResource($this->recommendedAnime2)
                : ['title' => $this->recommended_anime_2_title],

                $this->recommendedAnime3
                ? new AnimeResource($this->recommendedAnime3)
                : ['title' => $this->recommended_anime_3_title],
            ],

            'created_at' => $this->created_at->toDateTimeString(),
        ];
    }
}
