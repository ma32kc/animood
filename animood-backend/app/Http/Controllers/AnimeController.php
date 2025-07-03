<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Http\Resources\AnimeResource;
use App\Http\Resources\AnimeResourceCollection;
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
     *     operationId="getAnimeList",
     *     summary="Get list of anime with search, filters, offset, and limit",
     *     description="Returns a list of anime with optional search, filters, and offset/limit pagination for infinite scroll",
     *     tags={"Anime"},
     *     security={{"sanctum":{}}},
     *     @OA\Parameter(
     *         name="offset",
     *         in="query",
     *         description="Number of items to skip",
     *         required=false,
     *         @OA\Schema(type="integer", default=0)
     *     ),
     *     @OA\Parameter(
     *         name="limit",
     *         in="query",
     *         description="Number of items to return",
     *         required=false,
     *         @OA\Schema(type="integer", default=24)
     *     ),
     *     @OA\Parameter(
     *         name="search",
     *         in="query",
     *         description="Search by anime title",
     *         required=false,
     *         @OA\Schema(type="string")
     *     ),
     *     @OA\Parameter(
     *         name="status",
     *         in="query",
     *         description="Filter by anime status (e.g., ongoing, released)",
     *         required=false,
     *         @OA\Schema(type="string")
     *     ),
     *     @OA\Parameter(
     *         name="rating",
     *         in="query",
     *         description="Filter by anime rating (e.g., G, PG-13, R)",
     *         required=false,
     *         @OA\Schema(type="string")
     *     ),
     *     @OA\Parameter(
     *         name="aired_from",
     *         in="query",
     *         description="Filter by anime aired_on date from (YYYY-MM-DD)",
     *         required=false,
     *         @OA\Schema(type="string", format="date")
     *     ),
     *     @OA\Parameter(
     *         name="order",
     *         in="query",
     *         description="Order anime by field (e.g., popularity, aired_on)",
     *         required=false,
     *         @OA\Schema(type="string", enum={"popularity","aired_on"}, default="popularity")
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="List of anime with offset pagination",
     *         @OA\JsonContent(
     *             @OA\Property(property="data", type="array", @OA\Items(ref="#/components/schemas/AnimeResource")),
     *             @OA\Property(property="total", type="integer", example=123),
     *             @OA\Property(property="offset", type="integer", example=0),
     *             @OA\Property(property="limit", type="integer", example=24)
     *         )
     *     )
     * )
     */
    public function index()
    {
        $limit = request()->integer('limit', 24);
        $offset = request()->integer('offset', 0);
        $query = Anime::query();

        // Поиск по заголовкам
        if ($search = request('search')) {
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                    ->orWhere('title_en', 'like', "%{$search}%")
                    ->orWhere('title_ru', 'like', "%{$search}%")
                    ->orWhere('title_jp', 'like', "%{$search}%");
            });
        }

        // Фильтры
        if ($status = request('status')) {
            $query->where('status', $status);
        }

        if ($rating = request('rating')) {
            $query->where('rating', $rating);
        }

        if ($airedFrom = request('aired_from')) {
            $query->whereDate('aired_on', '>=', $airedFrom);
        }

        // Сортировка
        $order = request('order', 'popularity');
        if ($order === 'aired_on') {
            $query->orderByDesc('aired_on');
        } else {
            $query->orderByDesc('score');
        }

        // Общее количество для фронта
        $total = $query->count();

        // Получаем данные с offset + limit
        $animes = $query->offset($offset)->limit($limit)->get();

        return response()->json([
            'data' => AnimeResource::collection($animes),
            'total' => $total,
            'offset' => $offset,
            'limit' => $limit,
        ]);
    }

    /**
     * @OA\Get(
     *     path="/api/anime/{id}",
     *     operationId="getAnimeDetails",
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
     *     operationId="importAnimeFromShikimori",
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
