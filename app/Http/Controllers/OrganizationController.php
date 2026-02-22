<?php

namespace App\Http\Controllers;

use App\Models\Organization;
use App\Models\OrganizatonUser;
use App\Models\Role;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;

class OrganizationController extends Controller
{
    /**
     * Get user organizations
     */
    public function index(): JsonResponse
    {
        $user = Auth::user();
        $organizations = $user->organizations;

        return response()->json([
            'organizations' => $organizations
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
        ]);

        $userId = Auth::id();

        $organization = Organization::create([
            'name' => $validated['name'],
            'creator_id' => $userId,
            'owner_id' => $userId,
        ]);

        $ownerRole = Role::where('name', 'owner')->first();

        // $organization->users()->attach($userId, [
        //     'role_id' => $ownerRole->role_id,
        // ]);

        OrganizatonUser::create([
            "user_id" => $userId,
            "org_id" => $organization->org_id,
            "role_id" => $ownerRole->role_id
        ]);

        User::where("user_id", $userId)->update([
            "selected_org_id" => $organization->org_id
        ]);



        return response()->json($organization, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $org_id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $org_id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $org_id)
    {
        //
    }
}
