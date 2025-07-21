<?php

declare(strict_types=1);

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

/**
 * @OA\Schema(
 *     schema="SelectCustomizationItemRequest",
 *     required={"customization_item_id"},
 *     @OA\Property(property="customization_item_id", type="integer", example=1, description="ID выбранного предмета")
 * )
 */
class SelectCustomizationItemRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'customization_item_id' => ['required', 'integer', 'exists:customization_items,id'],
        ];
    }
}
