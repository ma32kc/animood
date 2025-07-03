<?php

declare(strict_types=1);

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @OA\Schema(
 *     schema="EmotionsStatsResponseResource",
 *     type="object",
 *     required={"data","total"},
 *     @OA\Property(
 *         property="data",
 *         type="array",
 *         @OA\Items(ref="#/components/schemas/EmotionStatsResource")
 *     ),
 *     @OA\Property(property="total", type="integer", example=36)
 * )
 */
class EmotionsStatsResponseResource extends JsonResource
{
    public static $wrap = null;
    
    /**
     * @param Request $request
     * @return array<string, mixed>
     */
    public function toArray($request): array
    {
        return [
            'data'  => EmotionStatsResource::collection($this->resource['data']),
            'total' => $this->resource['total'],
        ];
    }
}
