<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\User;
use App\Models\Feature;
use App\Models\SubscriptionPlan;

class SubscriptionService
{
    /**
     * Получить текущую активную подписку пользователя
     */
    public function getActiveSubscription(User $user): ?SubscriptionPlan
    {
        $subscription = $user->subscription()
            ->where('is_active', true)
            ->where(function ($query) {
                $query->whereNull('expires_at')
                    ->orWhere('expires_at', '>', now());
            })
            ->latest('started_at')
            ->first();

        return $subscription?->plan;
    }

    /**
     * Проверить наличие фичи у пользователя (по подписке или вручную купленной)
     */
    public function hasFeature(User $user, string $featureCode): bool
    {
        // 1. Ручная покупка
        $hasManual = $user->features()
            ->where('code', $featureCode)
            ->where(function ($query) {
                $query->whereNull('expires_at')
                    ->orWhere('expires_at', '>', now());
            })
            ->exists();

        if ($hasManual) {
            return true;
        }

        // 2. Подписка
        $plan = $this->getActiveSubscription($user);

        return $plan?->features()->where('code', $featureCode)->exists() ?? false;
    }

    /**
     * Проверка активного плана по коду
     */
    public function isOnPlan(User $user, string $planCode): bool
    {
        return $this->getActiveSubscription($user)?->code === $planCode;
    }

    /**
     * Назначить пользователю подписку
     */
    public function assignSubscription(User $user, SubscriptionPlan $plan, ?\DateTimeInterface $expiresAt = null): void
    {
        $user->subscription()
            ->where('is_active', true)
            ->update(['is_active' => false]);

        $user->subscription()->create([
            'subscription_plan_id' => $plan->id,
            'started_at' => now(),
            'expires_at' => $expiresAt,
            'is_active' => true,
        ]);
    }

    /**
     * Назначить подписку по коду
     */
    public function assignSubscriptionByCode(User $user, string $planCode, ?\DateTimeInterface $expiresAt = null): bool
    {
        $plan = SubscriptionPlan::where('code', $planCode)->first();

        if (! $plan) {
            return false;
        }

        $this->assignSubscription($user, $plan, $expiresAt);
        return true;
    }
}
