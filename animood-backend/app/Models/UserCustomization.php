<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class UserCustomization extends Model
{
    protected $fillable = ['user_id', 'customization_item_id', 'is_active'];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function customizationItem(): BelongsTo
    {
        return $this->belongsTo(CustomizationItem::class);
    }
}
