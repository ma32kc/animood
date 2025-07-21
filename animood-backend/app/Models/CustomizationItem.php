<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class CustomizationItem extends Model
{
    protected $fillable = ['code', 'name', 'type', 'preview_url', 'price'];

    public function userCustomizations(): HasMany
    {
        return $this->hasMany(UserCustomization::class);
    }
}
