<?php

declare(strict_types=1);

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @OA\Schema(
 *     schema="EmotionStatsResource",
 *     type="object",
 *     required={"mood","count","percentage"},
 *     @OA\Property(property="mood", type="string", example="Happy"),
 *     @OA\Property(property="count", type="integer", example=12),
 *     @OA\Property(property="percentage", type="number", format="float", example=33.3)
 * )
 */
class EmotionStatsResource extends JsonResource
{
    public static $wrap = null;
    
    /**
     * @param Request $request
     * @return array<string, mixed>
     */
    public function toArray($request): array
    {
        return [
            'mood'       => $this->mood,
            'count'      => $this->count,
            'percentage' => $this->percentage,
        ];
    }
}
