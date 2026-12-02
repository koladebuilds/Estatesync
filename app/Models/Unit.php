<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Str;

class Unit extends Model
{
    //
    protected $fillable = [
        'estate_id',
        'block_id',
        'unit_type_id',
        'unit_status_id',
        'property_code',
        'title',
        'bedrooms',
        'bathrooms',
        'floor_number',
    ];

    protected static function booted(): void
    {
        static::creating(function (Unit $unit){
            $unit->property_code = 'PROP-' . strtoupper(Str::random(6));
        });
    }

    public function estate(): BelongsTo
    {
        return $this->belongsTo(Estate::class);
    }

    public function block(): BelongsTo 
    {
        return $this->belongsTo(Block::class);
    }

    public function type(): BelongsTo
    {
        return $this->belongsTo(UnitType::class, 'unit_type_id');
    }

    public function status(): BelongsTo
    {
        return $this->belongsTo(UnitStatus::class, 'unit_status_id');
    }
}
