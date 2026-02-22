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
        Schema::create('tickets', function (Blueprint $table) {
            $table->uuid('tc_id')->primary();
            $table->foreignUuid('tcst_id')->references('tcst_id')->on('ticket_stages')->onDelete('cascade');
            $table->foreignUuid('org_id')->references('org_id')->on('organizations')->onDelete('cascade')->index();
            $table->string('name');
            $table->text('description')->nullable();
            $table->foreignUuid('creator_user_id')->references('user_id')->on('users')->onDelete('restrict');
            $table->foreignUuid('assign_user_id')->nullable()->references('user_id')->on('users')->onDelete('set null');
            $table->timestamp('due_at')->nullable();
            $table->timestamps();

            $table->index(['org_id', 'tcst_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('tickets');
    }
};
