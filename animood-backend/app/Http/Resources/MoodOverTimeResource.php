<?php

declare(strict_types=1);

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @OA\Schema(
 *     schema="MoodOverTimeResource",
 *     type="object",
 *     required={"month","mood","count"},
 *     @OA\Property(property="month", type="string", example="2025-06"),
 *     @OA\Property(property="mood", type="string", example="Happy"),
 *     @OA\Property(property="count", type="integer", example=12)
 * )
 */
class MoodOverTimeResource extends JsonResource
{
    public static $wrap = null;
    
    /**
     * @param Request $request
     * @return array<string, mixed>
     */
    public function toArray($request): array
    {
        return [
            'month' => $this->month,
            'mood'  => $this->mood,
            'count' => (int) $this->count,
        ];
    }
}
