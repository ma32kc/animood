<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Http\Requests\UpdateUserSettingRequest;
use App\Http\Resources\UserSettingResource;
use App\Models\UserSetting;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;

/**
 * @OA\Tag(
 *     name="Setting",
 *     description="User setting management"
 * )
 */
class UserSettingController extends Controller
{
    /**
     * @OA\Get(
     *     path="/api/profile/settings",
     *     operationId="getUserSettings",
     *     summary="Get user settings",
     *     tags={"Settings"},
     *     security={{"sanctum":{}}},
     *     @OA\Response(
     *         response=200,
     *         description="Current user settings",
     *         @OA\JsonContent(ref="#/components/schemas/UserSettingResource")
     *     )
     * )
     */
    public function show(): JsonResponse
    {
        $settings = Auth::user()->settings;

        return response()->json(new UserSettingResource($settings));
    }

    /**
     * @OA\Patch(
     *     path="/api/profile/settings",
     *     operationId="updateUserSettings",
     *     summary="Update user settings",
     *     tags={"Settings"},
     *     security={{"sanctum":{}}},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(ref="#/components/schemas/UpdateUserCustomizationRequest")
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Updated user settings",
     *         @OA\JsonContent(ref="#/components/schemas/UserSettingResource")
     *     )
     * )
     */
    public function update(UpdateUserSettingRequest $request): JsonResponse
    {
        $user = $request->user();

        $settings = UserSetting::updateOrCreate(
            ['user_id' => $user->id],
            $request->validated()
        );

        return response()->json(new UserSettingResource($settings));
    }
}
