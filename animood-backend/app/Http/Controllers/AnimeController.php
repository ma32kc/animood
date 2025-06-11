<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Http\Resources\AnimeResource;
use App\Models\Anime;
use App\Services\AnimeImportService;
use Illuminate\Http\Request;

/**
 * @OA\Tag(
 *     name="Anime",
 *     description="Anime list and details"
 * )
 */
class AnimeController extends Controller
{
    /**
     * @OA\Get(
     *     path="/api/anime",
     *     summary="Get list of anime",
     *     description="Returns a list of all anime",
     *     tags={"Anime"},
     *     security={{"sanctum":{}}},
     *     @OA\Response(
     *         response=200,
     *         description="List of anime",
     *         @OA\JsonContent(
     *             type="array",
     *             @OA\Items(ref="#/components/schemas/AnimeResource")
     *         )
     *     )
     * )
     */
    public function index()
    {
        return AnimeResource::collection(Anime::all());
    }

    /**
     * @OA\Get(
     *     path="/api/anime/{id}",
     *     summary="Get anime details",
     *     description="Returns details of a specific anime",
     *     tags={"Anime"},
     *     security={{"sanctum":{}}},
     *     @OA\Parameter(
     *         name="id",
     *         in="path",
     *         required=true,
     *         description="Anime ID",
     *         @OA\Schema(type="integer", example=1)
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Anime details",
     *         @OA\JsonContent(ref="#/components/schemas/AnimeResource")
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="Anime not found"
     *     )
     * )
     */
    public function show(Anime $anime): AnimeResource
    {
        return new AnimeResource($anime);
    }

    /**
     * @OA\Post(
     *     path="/api/anime/import",
     *     summary="Import anime from Shikimori",
     *     description="Imports anime by shikimori_id into local database",
     *     tags={"Anime"},
     *     security={{"sanctum":{}}},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             required={"shikimori_id"},
     *             @OA\Property(property="shikimori_id", type="integer", example=17074)
     *         )
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Imported anime",
     *         @OA\JsonContent(ref="#/components/schemas/AnimeResource")
     *     ),
     *     @OA\Response(
     *         response=422,
     *         description="Validation error"
     *     )
     * )
     */
    public function import(Request $request, AnimeImportService $animeImportService): AnimeResource
    {
        $validated = $request->validate([
            'shikimori_id' => ['required', 'integer'],
        ]);

        $anime = $animeImportService->import($validated['shikimori_id']);

        return new AnimeResource($anime);
    }
}
