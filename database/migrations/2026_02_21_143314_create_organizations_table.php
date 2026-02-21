<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('organizations', function (Blueprint $table) {
            $table->uuid("org_id")->primary();
            $table->foreignUuid("creator_id")->references("user_id")->on("users")->onDelete("set null")->nullable();
            $table->foreignUuid("owner_id")->references("user_id")->on("users")->onDelete("set null")->nullable();

            $table->timestamps();
            $table->string("name");
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('organizations');
    }
};
