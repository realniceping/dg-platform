<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class OrganizatonUser extends Model
{
    use HasUuids;

    protected $primaryKey = 'id';
    protected $guarded = ["id"];
    protected $table = "organization_users";
}
