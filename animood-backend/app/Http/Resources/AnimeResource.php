<?php

declare(strict_types=1);

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @OA\Schema(
 *     schema="AnimeResource",
 *     type="object",
 *     required={"id", "shikimori_id", "title", "description"},
 *     @OA\Property(property="id", type="integer", example=1),
 *     @OA\Property(property="shikimori_id", type="integer", example=20),
 *     @OA\Property(property="title", type="string", example="Naruto"),
 *     @OA\Property(property="title_en", type="string", example="Naruto"),
 *     @OA\Property(property="title_jp", type="string", example="ナルト"),
 *     @OA\Property(property="title_ru", type="string", example="Наруто"),
 *     @OA\Property(property="description", type="string", example="A story about a ninja who dreams of becoming Hokage."),
 *     @OA\Property(property="image", type="string", example="https://shikimori.one/system/animes/original/20.jpg"),
 *     @OA\Property(property="episodes", type="integer", example=220),
 *     @OA\Property(property="aired_on", type="string", format="date", example="2002-10-03"),
 *     @OA\Property(property="status", type="string", example="released"),
 *     @OA\Property(property="rating", type="string", example="pg_13"),
 *     @OA\Property(property="score", type="string", example="8.01"),
 *     @OA\Property(property="created_at", type="string", format="date-time"),
 *     @OA\Property(property="updated_at", type="string", format="date-time")
 * )
 */
class AnimeResource extends JsonResource
{
    /**
     * @param Request $request
     * @return array<string, mixed>
     */
    public function toArray($request): array
    {
        return [
            'id'           => $this->id,
            'shikimori_id' => $this->shikimori_id,
            'title'        => $this->title,
            'title_en'     => $this->title_en,
            'title_jp'     => $this->title_jp,
            'title_ru'     => $this->title_ru,
            'description'  => $this->description,
            'image'        => $this->image,
            'episodes'     => $this->episodes,
            'aired_on'     => $this->aired_on,
            'status'       => $this->status,
            'rating'       => $this->rating,
            'score'        => $this->score,
            'created_at'   => $this->created_at,
            'updated_at'   => $this->updated_at,
        ];
    }
}
