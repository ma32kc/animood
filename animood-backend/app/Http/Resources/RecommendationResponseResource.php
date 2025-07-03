<?php

declare(strict_types=1);

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @OA\Schema(
 *     schema="RecommendationResponseResource",
 *     type="object",
 *     required={"recommendations","raw_response"},
 *     @OA\Property(
 *         property="recommendations",
 *         type="array",
 *         @OA\Items(type="string", example="Your Name")
 *     ),
 *     @OA\Property(property="raw_response", type="string", example="- Your Name\n- Violet Evergarden\n- Clannad")
 * )
 */
class RecommendationResponseResource extends JsonResource
{
    public static $wrap = null;
    
    /**
     * @param Request $request
     * @return array<string, mixed>
     */
    public function toArray($request): array
    {
        return [
            'recommendations' => $this->resource['recommendations'],
            'raw_response'    => $this->resource['raw_response'],
        ];
    }
}
