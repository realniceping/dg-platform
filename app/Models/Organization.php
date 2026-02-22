<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
// use Laravel\Sanctum\HasApiTokens;

class Organization extends Model
{
    use  HasUuids;

    protected $primaryKey = 'org_id';

    protected $fillable = [
        'name',
        'creator_id',
        'owner_id',
    ];

    /**
     * Get the users that belong to this organization.
     */
    public function users(): BelongsToMany
    {
        return $this->belongsToMany(User::class, 'organization_user', 'org_id', 'user_id')
            ->withPivot('role_id')
            ->withTimestamps();
    }

    /**
     * Get the ticket stages that belong to this organization.
     */
    public function ticketStages(): HasMany
    {
        return $this->hasMany(TicketStage::class, 'org_id', 'org_id');
    }

    /**
     * Get all tickets that belong to this organization.
     */
    public function tickets(): HasMany
    {
        return $this->hasMany(Ticket::class, 'org_id', 'org_id');
    }
}
