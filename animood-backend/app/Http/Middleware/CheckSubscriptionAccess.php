<?php

declare(strict_types=1);

namespace App\Http\Middleware;

use App\Services\SubscriptionService;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckSubscriptionAccess
{
    public function __construct(protected SubscriptionService $subscriptionService)
    {
    }

    /**
     * Handle an incoming request.
     *
     * @param  \Closure(Request): Response  $next
     */
    public function handle(Request $request, Closure $next, string $feature): Response
    {
        $user = $request->user();

        if (! $user || ! $this->subscriptionService->hasFeature($user, $feature)) {
            return response()->json([
                'message' => 'Доступ к функции запрещён по вашей подписке.',
            ], 403);
        }

        return $next($request);
    }
}
