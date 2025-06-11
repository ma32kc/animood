<?php

declare(strict_types=1);

namespace App\Http\Requests\Recommendations;

use Illuminate\Foundation\Http\FormRequest;

/**
 * @OA\Schema(
 *     schema="GenerateRecommendationRequest",
 *     type="object",
 *     required={"anime_id","mood","text"},
 *     @OA\Property(property="anime_id", type="integer", example=1),
 *     @OA\Property(property="mood", type="string", example="Happy"),
 *     @OA\Property(property="text", type="string", example="Это было очень легкое и радостное аниме, мне понравились герои.")
 * )
 */
class GenerateRecommendationRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'anime_id' => ['required', 'exists:animes,id'],
            'mood'     => ['required', 'string'],
            'text'     => ['required', 'string'],
        ];
    }
}
