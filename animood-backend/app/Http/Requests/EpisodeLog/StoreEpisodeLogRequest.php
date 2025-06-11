<?php

declare(strict_types=1);

namespace App\Http\Requests\EpisodeLog;

use Illuminate\Foundation\Http\FormRequest;

/**
 * @OA\Schema(
 *     schema="StoreEpisodeLogRequest",
 *     type="object",
 *     required={"anime_id","episode_number","mood"},
 *     @OA\Property(property="anime_id", type="integer", example=1),
 *     @OA\Property(property="episode_number", type="integer", example=5),
 *     @OA\Property(property="mood", type="string", example="Excited"),
 *     @OA\Property(property="text", type="string", example="The fight scene was epic!", nullable=true)
 * )
 */
class StoreEpisodeLogRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'anime_id'       => ['required', 'exists:animes,id'],
            'episode_number' => ['required', 'integer', 'min:1'],
            'mood'           => ['required', 'string'],
            'text'           => ['nullable', 'string'],
        ];
    }
}
