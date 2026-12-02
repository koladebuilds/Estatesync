<?php

namespace App\Models;

use App\Models\Block;
use App\Models\Unit;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Model;

class Block extends Model
{
    //
    protected $fillable = [
        'estate_id',
        'name',
    ];

    public function estate(): BelongsTo
    {
        return $this->belongsTo(Estate::class);
    }

    public function units(): HasMany
    {
        return $this->hasMany(Unit::class);
    }
}
