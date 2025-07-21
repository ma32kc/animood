<?php

use App\Http\Controllers\AiLogController;
use App\Http\Controllers\AnalyticsController;
use App\Http\Controllers\CustomizationController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\RecommendationsController;
use App\Http\Controllers\UserSettingController;
use Illuminate\Support\Facades\Route;

use App\Http\Controllers\AuthController;
use App\Http\Controllers\AnimeController;
use App\Http\Controllers\EpisodeLogController;
use App\Http\Controllers\UserCustomizationController;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::post('/logout', [AuthController::class, 'logout']);
Route::get('/me', [AuthController::class, 'me'])->middleware('auth:sanctum');
Route::middleware('auth:sanctum')->post('/recommendations/generate/{episodeLog}', [RecommendationsController::class, 'generate']);
Route::middleware('auth:sanctum')->get('/analytics/mood-over-time', [AnalyticsController::class, 'moodOverTime']);
Route::middleware('auth:sanctum')->get('/ai-logs', [AiLogController::class, 'index']);
Route::middleware('auth:sanctum')->get('/profile/summary', [ProfileController::class, 'summary']);
Route::middleware('auth:sanctum')->get('/profile/emotions-stats', [ProfileController::class, 'emotionsStats']);
Route::middleware('auth:sanctum')->get('/profile/top-anime', [ProfileController::class, 'topAnime']);
Route::middleware('auth:sanctum')->get('/recommendations/history', [RecommendationsController::class, 'history']);
Route::middleware('auth:sanctum')->post('/recommendations/generate', [RecommendationsController::class, 'generate']);
Route::middleware('auth:sanctum')->delete('/ai-logs/{id}', [RecommendationsController::class, 'destroy']);
Route::middleware('auth:sanctum')->post('/episode-logs/{episodeLog}/analyze', [EpisodeLogController::class, 'analyze']);
Route::middleware('auth:sanctum')->get('/profile/settings', [UserSettingController::class, 'show']);
Route::middleware('auth:sanctum')->put('/profile/settings', [UserSettingController::class, 'update']);
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/customizations', [CustomizationController::class, 'index']);
    Route::post('/customizations/select', [CustomizationController::class, 'select']);
});

Route::middleware('auth:sanctum')->group(function () {
    Route::apiResource('anime', AnimeController::class)->only(['index', 'show']);
    Route::post('/anime/import', [AnimeController::class, 'import']);
    Route::apiResource('episode-logs', EpisodeLogController::class);
});

Route::prefix('shikimori')->group(function () {
    Route::get('/search', [\App\Http\Controllers\ShikimoriController::class, 'search']);
    Route::get('/anime/{id}', [\App\Http\Controllers\ShikimoriController::class, 'getAnime']);
});