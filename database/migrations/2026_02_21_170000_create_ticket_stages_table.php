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
        Schema::create('ticket_stages', function (Blueprint $table) {
            $table->uuid('tcst_id')->primary();
            $table->foreignUuid('org_id')->references('org_id')->on('organizations')->onDelete('cascade');
            $table->string('name');
            $table->string('color');
            $table->boolean('is_completed')->default(false);
            $table->integer('position')->nullable();
            $table->timestamps();

            $table->unique(['org_id', 'name']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('ticket_stages');
    }
};
