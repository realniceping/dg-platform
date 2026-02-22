<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Ticket extends Model
{
    use HasUuids, HasFactory;

    protected $primaryKey = 'tc_id';

    protected $fillable = [
        'tcst_id',
        'org_id',
        'name',
        'description',
        'creator_user_id',
        'assign_user_id',
        'due_at',
    ];

    protected $casts = [
        'due_at' => 'datetime',
    ];

    public function ticketStage(): BelongsTo
    {
        return $this->belongsTo(TicketStage::class, 'tcst_id', 'tcst_id');
    }

    public function organization(): BelongsTo
    {
        return $this->belongsTo(Organization::class, 'org_id', 'org_id');
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'creator_user_id', 'user_id');
    }

    public function assignee(): BelongsTo
    {
        return $this->belongsTo(User::class, 'assign_user_id', 'user_id');
    }
}
