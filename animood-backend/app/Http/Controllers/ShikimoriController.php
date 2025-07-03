<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Services\ShikimoriApiService;
use Illuminate\Http\Request;

/**
 * @OA\Tag(
 *     name="Shikimori",
 *     description="Integration with Shikimori API"
 * )
 */
class ShikimoriController extends Controller
{
    public function __construct(
        protected ShikimoriApiService $shikimoriApiService
    ) {}

    /**
     * @OA\Get(
     *     path="/api/shikimori/search",
     *     operationId="searchShikimoriAnime",
     *     summary="Search anime in Shikimori",
     *     description="Searches anime in Shikimori API",
     *     tags={"Shikimori"},
     *     @OA\Parameter(
     *         name="query",
     *         in="query",
     *         required=true,
     *         @OA\Schema(type="string"),
     *         description="Search query"
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Search results",
     *         @OA\JsonContent(type="array", @OA\Items(type="object"))
     *     )
     * )
     */
    public function search(Request $request)
    {
        $query = $request->query('query', '');

        $results = $this->shikimoriApiService->searchAnime($query);

        return response()->json($results);
    }

    /**
     * @OA\Get(
     *     path="/api/shikimori/anime/{id}",
     *     operationId="getShikimoriAnimeById",
     *     summary="Get anime by ID from Shikimori",
     *     description="Gets full anime info from Shikimori API",
     *     tags={"Shikimori"},
     *     @OA\Parameter(
     *         name="id",
     *         in="path",
     *         required=true,
     *         @OA\Schema(type="integer"),
     *         description="Shikimori Anime ID"
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Anime data",
     *         @OA\JsonContent(type="object")
     *     )
     * )
     */
    public function getAnime(int $id)
    {
        $anime = $this->shikimoriApiService->getAnime($id);

        return response()->json($anime);
    }
}
