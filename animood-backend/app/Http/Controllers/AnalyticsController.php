<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Http\Resources\MoodOverTimeResource;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

/**
 * @OA\Tag(
 *     name="Analytics",
 *     description="User analytics"
 * )
 */
class AnalyticsController extends Controller
{
    /**
     * @OA\Get(
     *     path="/api/analytics/mood-over-time",
     *     operationId="getMoodOverTime",
     *     summary="Get mood over time",
     *     description="Returns mood count grouped by month for current user",
     *     tags={"Analytics"},
     *     security={{"sanctum":{}}},
     *     @OA\Response(
     *         response=200,
     *         description="Mood over time data",
     *         @OA\JsonContent(
     *             type="array",
     *             @OA\Items(ref="#/components/schemas/MoodOverTimeResource")
     *         )
     *     )
     * )
     */
    public function moodOverTime()
    {
        $results = DB::table('episode_logs')
            ->selectRaw("DATE_FORMAT(created_at, '%Y-%m') as month, mood, COUNT(*) as count")
            ->where('user_id', Auth::id())
            ->groupBy(DB::raw("DATE_FORMAT(created_at, '%Y-%m')"), 'mood')
            ->orderBy('month')
            ->get();

        return MoodOverTimeResource::collection($results);
    }
}
