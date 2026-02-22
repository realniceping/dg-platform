<?php

namespace App\Http\Controllers;

use App\Models\Ticket;
use App\Models\TicketStage;
use App\Http\Requests\StoreTicketRequest;
use App\Http\Requests\UpdateTicketRequest;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;

class TicketController extends Controller
{
    /**
     * Get all tickets for the current organization (paginated).
     * GET /api/tickets
     */
    public function index(): JsonResponse
    {
        $user = Auth::user();
        $orgId = $user->selected_org_id;

        if (!$orgId) {
            return response()->json(['message' => 'No organization selected'], 400);
        }

        $tickets = Ticket::where('org_id', $orgId)
            ->with(['creator', 'assignee', 'ticketStage'])
            ->orderBy('due_at')
            ->paginate(15);

        return response()->json($tickets);
    }

    /**
     * Create a new ticket.
     * POST /api/tickets
     */
    public function store(StoreTicketRequest $request): JsonResponse
    {
        $user = Auth::user();
        $orgId = $user->selected_org_id;

        if (!$orgId) {
            return response()->json(['message' => 'No organization selected'], 400);
        }

        $validated = $request->validated();

        // If tcst_id not provided, get the first stage (by position)
        if (!isset($validated['tcst_id'])) {
            $firstStage = TicketStage::where('org_id', $orgId)
                ->orderBy('position')
                ->first();

            if (!$firstStage) {
                return response()->json(['message' => 'No ticket stages found in organization'], 400);
            }

            $validated['tcst_id'] = $firstStage->tcst_id;
        }

        // Check that the stage belongs to the current organization
        $stage = TicketStage::where('tcst_id', $validated['tcst_id'])
            ->where('org_id', $orgId)
            ->first();

        if (!$stage) {
            return response()->json(['message' => 'Ticket stage not found or does not belong to your organization'], 400);
        }

        $validated['org_id'] = $orgId;
        $validated['creator_user_id'] = Auth::id();

        $ticket = Ticket::create($validated);

        return response()->json($ticket, 201);
    }

    /**
     * Get a specific ticket.
     * GET /api/tickets/{tc_id}
     */
    public function show(string $tc_id): JsonResponse
    {
        $user = Auth::user();
        $orgId = $user->selected_org_id;

        $ticket = Ticket::where('tc_id', $tc_id)
            ->where('org_id', $orgId)
            ->with(['creator', 'assignee', 'ticketStage'])
            ->first();

        if (!$ticket) {
            return response()->json(['message' => 'Ticket not found'], 404);
        }

        return response()->json($ticket);
    }

    /**
     * Update a ticket.
     * PUT /api/tickets/{tc_id}
     */
    public function update(UpdateTicketRequest $request, string $tc_id): JsonResponse
    {
        $user = Auth::user();
        $orgId = $user->selected_org_id;

        $ticket = Ticket::where('tc_id', $tc_id)
            ->where('org_id', $orgId)
            ->first();

        if (!$ticket) {
            return response()->json(['message' => 'Ticket not found'], 404);
        }

        $validated = $request->validated();

        // If updating tcst_id, check that it belongs to the organization
        if (isset($validated['tcst_id'])) {
            $stage = TicketStage::where('tcst_id', $validated['tcst_id'])
                ->where('org_id', $orgId)
                ->first();

            if (!$stage) {
                return response()->json(['message' => 'Ticket stage not found or does not belong to your organization'], 400);
            }
        }

        $ticket->update($validated);

        return response()->json($ticket);
    }

    /**
     * Delete a ticket.
     * DELETE /api/tickets/{tc_id}
     */
    public function destroy(string $tc_id): JsonResponse
    {
        $user = Auth::user();
        $orgId = $user->selected_org_id;

        $ticket = Ticket::where('tc_id', $tc_id)
            ->where('org_id', $orgId)
            ->first();

        if (!$ticket) {
            return response()->json(['message' => 'Ticket not found'], 404);
        }

        $ticket->delete();

        return response()->json(['message' => 'Ticket deleted successfully']);
    }
}
