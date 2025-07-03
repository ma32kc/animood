<?php

declare(strict_types=1);

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @OA\Schema(
 *     schema="AuthTokenResource",
 *     type="object",
 *     required={"token"},
 *     @OA\Property(property="token", type="string", example="eyJ0eXAiOiJKV1QiLCJhbGci...")
 * )
 */
class AuthTokenResource extends JsonResource
{
    public static $wrap = null;
    
    /**
     * @param Request $request
     * @return array<string, mixed>
     */
    public function toArray($request): array
    {
        return [
            'token' => $this->token,
        ];
    }
}
