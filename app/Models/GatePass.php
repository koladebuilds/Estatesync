<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class GatePass extends Model
{
    /**
     * @var list<string>
     */
    protected $fillable = [
        'tenancy_id',
        'gate_pass_status_id',
        'verified_by',
        'visitor_name',
        'visitor_phone',
        'access_code',
        'vehicle_plate',
        'expected_arrival',
        'expires_at',
        'verified_at',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'expected_arrival' => 'datetime',
            'expires_at' => 'datetime',
            'verified_at' => 'datetime',
        ];
    }

    public function tenancy(): BelongsTo
    {
        return $this->belongsTo(Tenancy::class);
    }
}
