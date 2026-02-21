<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Laravel\Sanctum\HasApiTokens;

class Organization extends Model
{
    use HasApiTokens, HasUuids;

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
}
