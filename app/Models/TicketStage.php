<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class TicketStage extends Model
{
    use HasUuids;

    protected $primaryKey = 'tcst_id';

    protected $fillable = [
        'org_id',
        'name',
        'color',
        'is_completed',
        'position',
    ];

    /**
     * Get the organization that owns this ticket stage.
     */
    public function organization(): BelongsTo
    {
        return $this->belongsTo(Organization::class, 'org_id', 'org_id');
    }

    /**
     * Get all tickets in this stage.
     */
    public function tickets(): HasMany
    {
        return $this->hasMany(Ticket::class, 'tcst_id', 'tcst_id');
    }
}
