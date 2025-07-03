<?php

declare(strict_types=1);

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @OA\Schema(
 *     schema="EpisodeLogResource",
 *     type="object",
 *     required={"id","anime","episode_number","mood","text","created_at"},
 *     @OA\Property(property="id", type="integer", example=1),
 *     @OA\Property(property="anime", ref="#/components/schemas/AnimeResource"),
 *     @OA\Property(property="episode_number", type="integer", example=5),
 *     @OA\Property(property="mood", type="string", example="Excited"),
 *     @OA\Property(property="text", type="string", example="The fight scene was epic!", nullable=true),
 *     @OA\Property(property="ai_response", type="string", example="Cool!", nullable=true),
 *     @OA\Property(property="created_at", type="string", format="date-time", example="2025-06-11T18:00:00")
 * )
 */
class EpisodeLogResource extends JsonResource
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
            'anime' => new AnimeResource($this->anime),
            'episode_number' => $this->episode_number,
            'mood' => $this->mood,
            'text' => $this->text,
            'ai_response' => $this->ai_response,
            'created_at' => $this->created_at->toDateTimeString(),
        ];
    }
}
