<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Http\Requests\SelectCustomizationItemRequest;
use App\Http\Resources\CustomizationItemResource;
use App\Models\CustomizationItem;
use App\Models\UserCustomization;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

/**
 * @OA\Tag(
 *     name="Customization",
 *     description="User customization items"
 * )
 */
class CustomizationController extends Controller
{
    /**
     * @OA\Get(
     *     path="/api/customizations",
     *     operationId="getCustomizationItems",
     *     summary="Get available customization items grouped by type",
     *     tags={"Customization"},
     *     security={{"sanctum":{}}},
     *     @OA\Response(
     *         response=200,
     *         description="Grouped customization items",
     *         @OA\JsonContent(
     *             type="object",
     *             @OA\Property(
     *                 property="avatar",
     *                 type="array",
     *                 @OA\Items(ref="#/components/schemas/CustomizationItemResource")
     *             ),
     *             @OA\Property(
     *                 property="frame",
     *                 type="array",
     *                 @OA\Items(ref="#/components/schemas/CustomizationItemResource")
     *             ),
     *             @OA\Property(
     *                 property="cover",
     *                 type="array",
     *                 @OA\Items(ref="#/components/schemas/CustomizationItemResource")
     *             ),
     *             @OA\Property(
     *                 property="sticker",
     *                 type="array",
     *                 @OA\Items(ref="#/components/schemas/CustomizationItemResource")
     *             ),
     *             @OA\Property(
     *                 property="status",
     *                 type="array",
     *                 @OA\Items(ref="#/components/schemas/CustomizationItemResource")
     *             ),
     *             @OA\Property(
     *                 property="skin",
     *                 type="array",
     *                 @OA\Items(ref="#/components/schemas/CustomizationItemResource")
     *             )
     *         )
     *     )
     * )
     */
    public function index(): JsonResponse
    {
        $grouped = CustomizationItem
            ::get()
            ->groupBy('type')
            ->map(fn ($items) => CustomizationItemResource::collection($items)->resolve());

        return response()->json($grouped);
    }

    /**
     * @OA\Post(
     *     path="/api/customizations/select",
     *     operationId="selectCustomizationItem",
     *     summary="Select or buy a customization item for the current user",
     *     tags={"Customization"},
     *     security={{"sanctum":{}}},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(ref="#/components/schemas/SelectCustomizationItemRequest")
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Selection or purchase successful",
     *         @OA\JsonContent(ref="#/components/schemas/CustomizationItemResource")
     *     ),
     *     @OA\Response(
     *         response=403,
     *         description="Insufficient funds or access denied"
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="Item not found"
     *     )
     * )
     */

    public function select(SelectCustomizationItemRequest $request): JsonResponse
    {
        $user = Auth::user();
        $item = CustomizationItem::findOrFail($request->customization_item_id);

        return DB::transaction(function () use ($user, $item) {
            // Сброс активности всех предметов этого типа
            $user->customizations()
                ->whereHas('customizationItem', fn ($q) => $q->where('type', $item->type))
                ->update(['is_active' => false]);

            $alreadyOwned = $user->customizations()
                ->where('customization_item_id', $item->id)
                ->exists();

            if (! $alreadyOwned) {
                if ($item->price > 0) {
                    if ($user->balance < $item->price) {
                        return response()->json(['message' => 'Недостаточно средств'], 403);
                    }

                    $user->decrement('balance', $item->price);
                }

                $user->customizations()->create([
                    'customization_item_id' => $item->id,
                    'is_active' => true,
                ]);
            } else {
                $user->customizations()
                    ->where('customization_item_id', $item->id)
                    ->update(['is_active' => true]);
            }

            return response()->json(new CustomizationItemResource($item));
        });
    }
}
