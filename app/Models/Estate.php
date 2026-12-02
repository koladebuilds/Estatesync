<?php

namespace App\Models;

use App\Models\Block;
use App\Models\Unit;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Estate extends Model
{
    //
    protected $fillable = [
        'name',
        'address',
        'city',
        'state_id',
    ];

    public function users(): BelongsToMany
    {
        return $this->belongsToMany(User::class)->withTimestamps();
    }

    public function blocks(): HasMany
    {
        return $this->hasMany(Block::class);
    }

    public function units(): Hasmany
    {
        return $this->hasMany(Unit::class);
    }

  
}
