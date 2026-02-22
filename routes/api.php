<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\OrganizationController;
use App\Http\Controllers\TicketStageController;
use App\Http\Controllers\TicketController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get("/hash/{plain_text}", [AuthController::class, "getHash"]);
Route::post("/login", [AuthController::class, "login"]);

Route::middleware('auth:sanctum')->group(function () {
    Route::get("/user", [AuthController::class, "user"]);
    Route::post("/logout", [AuthController::class, "logout"]);

    Route::apiResource('/organizations', OrganizationController::class);
    Route::apiResource('/stages', TicketStageController::class);
    Route::apiResource('/tickets', TicketController::class);
});

