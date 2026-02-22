<?php

namespace App\Http\Controllers;

use App\Models\TicketStage;
use App\Http\Requests\StoreTicketStageRequest;
use App\Http\Requests\UpdateTicketStageRequest;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;

class TicketStageController extends Controller
{
    /**
     * Get all ticket stages for the current organization.
     */
    public function index(): JsonResponse
    {
        $user = Auth::user();
        $orgId = $user->selected_org_id;

        if (!$orgId) {
            return response()->json(['message' => 'No organization selected'], 400);
        }

        $stages = TicketStage::where('org_id', $orgId)
            ->orderBy('position')
            ->get();

        return response()->json([
            'stages' => $stages
        ]);
    }

    /**
     * Create a new ticket stage.
     */
    public function store(StoreTicketStageRequest $request): JsonResponse
    {
        $user = Auth::user();
        $orgId = $user->selected_org_id;

        if (!$orgId) {
            return response()->json(['message' => 'No organization selected'], 400);
        }

        $validated = $request->validated();

        $stage = TicketStage::create([
            'org_id' => $orgId,
            'name' => $validated['name'],
            'color' => $validated['color'],
            'is_completed' => $validated['is_completed'] ?? false,
            'position' => $validated['position'] ?? null,
        ]);

        return response()->json($stage, 201);
    }

    /**
     * Get a specific ticket stage.
     */
    public function show(string $tcst_id): JsonResponse
    {
        $user = Auth::user();
        $orgId = $user->selected_org_id;

        $stage = TicketStage::where('tcst_id', $tcst_id)
            ->where('org_id', $orgId)
            ->first();

        if (!$stage) {
            return response()->json(['message' => 'Stage not found'], 404);
        }

        return response()->json($stage);
    }

    /**
     * Update a ticket stage.
     */
    public function update(UpdateTicketStageRequest $request, string $tcst_id): JsonResponse
    {
        $user = Auth::user();
        $orgId = $user->selected_org_id;

        $stage = TicketStage::where('tcst_id', $tcst_id)
            ->where('org_id', $orgId)
            ->first();

        if (!$stage) {
            return response()->json(['message' => 'Stage not found'], 404);
        }

        $validated = $request->validated();
        $stage->update($validated);

        return response()->json($stage);
    }

    /**
     * Delete a ticket stage.
     */
    public function destroy(string $tcst_id): JsonResponse
    {
        $user = Auth::user();
        $orgId = $user->selected_org_id;

        $stage = TicketStage::where('tcst_id', $tcst_id)
            ->where('org_id', $orgId)
            ->first();

        if (!$stage) {
            return response()->json(['message' => 'Stage not found'], 404);
        }

        $stage->delete();

        return response()->json(['message' => 'Stage deleted successfully']);
    }
}
