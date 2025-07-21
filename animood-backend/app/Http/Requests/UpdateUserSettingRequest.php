<?php

declare(strict_types=1);

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

/**
 * @OA\Schema(
 *     schema="UpdateUserCustomizationRequest",
 *     required={"theme"},
 *     @OA\Property(property="theme", type="string", enum={"dark", "light"}, example="dark", description="UI theme"),
 *     @OA\Property(property="avatar", type="string", nullable=true, example="avatar1.png", description="Avatar identifier or path"),
 *     @OA\Property(property="mood_emoji", type="string", nullable=true, example="😎", description="Mood emoji")
 * )
 */
class UpdateUserSettingRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'theme' => ['required', 'string', Rule::in(['dark', 'light'])], // Free-лимит
            'avatar' => ['nullable', 'string', 'max:255'],
            'mood_emoji' => ['nullable', 'string', 'max:10'],
        ];
    }
}
