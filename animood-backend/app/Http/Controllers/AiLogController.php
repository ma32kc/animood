<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Http\Resources\AiLogResource;
use App\Models\AiLog;
use Illuminate\Support\Facades\Auth;

/**
 * @OA\Tag(
 *     name="AI Logs",
 *     description="User AI logs"
 * )
 */
class AiLogController extends Controller
{
    /**
     * @OA\Get(
     *     path="/api/ai-logs",
     *     operationId="getAiLogs",
     *     summary="Get AI logs of current user",
     *     description="Returns a list of AI logs for the authenticated user",
     *     tags={"AI Logs"},
     *     security={{"sanctum":{}}},
     *     @OA\Response(
     *         response=200,
     *         description="List of AI logs",
     *         @OA\JsonContent(
     *             type="array",
     *             @OA\Items(ref="#/components/schemas/AiLogResource")
     *         )
     *     )
     * )
     */
    public function index()
    {
        $aiLogs = AiLog::with('anime')
            ->where('user_id', Auth::id())
            ->orderByDesc('created_at')
            ->get();

        return AiLogResource::collection($aiLogs);
    }
}
