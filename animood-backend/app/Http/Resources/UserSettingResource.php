<?php

declare(strict_types=1);

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @OA\Schema(
 *     schema="UserSettingResource",
 *     @OA\Property(property="theme", type="string", example="dark"),
 *     @OA\Property(property="avatar", type="string", example="avatar1.png"),
 *     @OA\Property(property="mood_emoji", type="string", example="😎"),
 *     @OA\Property(property="language", type="string", example="ru")
 * )
 */
class UserSettingResource extends JsonResource
{
    public static $wrap = null;

    public function toArray(Request $request): array
    {
        /**
         * @param Request $request
         * @return array<string, mixed>
         */
        return [
            'theme' => $this->theme,
            'avatar' => $this->avatar,
            'mood_emoji' => $this->mood_emoji,
            'language' => $this->language,
        ];
    }
}
