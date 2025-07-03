<?php

declare(strict_types=1);

namespace App\Http\Resources;

use App\Models\AiLog;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @OA\Schema(
 *     schema="AiLogResource",
 *     type="object",
 *     required={"id","anime","mood","input_text","ai_response","created_at"},
 *     @OA\Property(property="id", type="integer", example=1),
 *     @OA\Property(property="anime", ref="#/components/schemas/AnimeResource"),
 *     @OA\Property(property="mood", type="string", example="Happy"),
 *     @OA\Property(property="input_text", type="string", example="This episode was amazing!"),
 *     @OA\Property(property="ai_response", type="string", example="I'm glad you enjoyed it! Here's a recommendation."),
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
            'id'           => $this->id,
            'anime'        => new AnimeResource($this->anime),
            'mood'         => $this->mood,
            'input_text'   => $this->input_text,
            'ai_response'  => $this->ai_response,
            'created_at'   => $this->created_at->toDateTimeString(),
        ];
    }
}
