<?php

declare(strict_types=1);

namespace App\Http\Requests\EpisodeLog;

use Illuminate\Foundation\Http\FormRequest;

/**
 * @OA\Schema(
 *     schema="UpdateEpisodeLogRequest",
 *     type="object",
 *     @OA\Property(property="mood", type="string", example="Relaxed"),
 *     @OA\Property(property="text", type="string", example="Loved the pacing of this episode.", nullable=true)
 * )
 */
class UpdateEpisodeLogRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'mood' => ['sometimes', 'string'],
            'text' => ['nullable', 'string'],
        ];
    }
}
