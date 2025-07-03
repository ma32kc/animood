<?php

namespace App\Policies;

use App\Models\EpisodeLog;
use App\Models\User;
use Illuminate\Auth\Access\Response;
use Log;

class EpisodeLogPolicy
{
    /**
     * Determine whether the user can view the model.
     */
    public function view(User $user, EpisodeLog $episodeLog): bool
    {
        return $episodeLog->user_id === $user->id;
    }

    /**
     * Determine whether the user can update the model.
     */
    public function update(User $user, EpisodeLog $episodeLog): bool
    {
        return $episodeLog->user_id === $user->id;
    }

    /**
     * Determine whether the user can delete the model.
     */
    public function delete(User $user, EpisodeLog $episodeLog): bool
    {
        return $episodeLog->user_id === $user->id;
    }

}
