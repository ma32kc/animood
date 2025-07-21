<?php

declare(strict_types=1);

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @OA\Schema(
 *     schema="CustomizationItemResource",
 *     title="CustomizationItemResource",
 *     @OA\Property(property="id", type="integer", example=1),
 *     @OA\Property(property="name", type="string", example="Neon Avatar"),
 *     @OA\Property(property="type", type="string", example="avatar"),
 *     @OA\Property(property="price", type="integer", example=100),
 *     @OA\Property(property="preview_url", type="string", format="url", example="https://cdn.site/avatar.png"),
 *     @OA\Property(property="owned", type="boolean", example=true, description="Пользователь владеет предметом"),
 *     @OA\Property(property="is_selected", type="boolean", example=false, description="Предмет выбран пользователем")
 * )
 */
class CustomizationItemResource extends JsonResource
{
    public function toArray($request): array
    {
        $user = $request->user();

        return [
            'id' => $this->id,
            'name' => $this->name,
            'type' => $this->type,
            'price' => $this->price,
            'preview_url' => $this->preview_url,
            'owned' => $user ? $user->customizations->contains('customization_item_id', $this->id) : false,
            'is_selected' => $user
                ? optional($user->customizations->firstWhere('customization_item_id', $this->id))->is_active ?? false
                : false,
        ];
    }
}
