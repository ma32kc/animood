<?php

declare(strict_types=1);

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @OA\Schema(
 *     schema="ProfileSummaryResource",
 *     type="object",
 *     required={"summary","mood_stats"},
 *     @OA\Property(property="summary", type="string", example="Ты — 70% меланхолик, 30% романтик. Ты любишь глубокие, трогательные истории."),
 *     @OA\Property(
 *         property="mood_stats",
 *         type="array",
 *         @OA\Items(
 *             type="object",
 *             @OA\Property(property="mood", type="string", example="Happy"),
 *             @OA\Property(property="count", type="integer", example=12)
 *         )
 *     )
 * )
 */
class ProfileSummaryResource extends JsonResource
{
    public static $wrap = null;
    
    /**
     * @param Request $request
     * @return array<string, mixed>
     */
    public function toArray($request): array
    {
        return [
            'summary'    => $this->resource['summary'],
            'mood_stats' => $this->resource['mood_stats']->map(fn ($m) => [
                'mood'  => $m->mood,
                'count' => $m->count,
            ]),
        ];
    }
}
