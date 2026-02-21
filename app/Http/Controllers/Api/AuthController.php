<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{

    public function getHash(String $plain_text){
        return Hash::make($plain_text);
    }
    /**
     * Login user and create session
     */
    public function login(Request $request)
    {
     
        $credentials = $request->validate([
            'email' => 'required|email',
            'password' => 'required|string',
        ]);

        $user = User::where("email", $credentials['email'])->first();

        if(!$user){
            return response()->json(["message" => "Пользователь не существует"], 401);
        }

        if(!Hash::check($credentials["password"], $user->password)){
            return response()->json(["message" => "Неверный пароль"], 401);

        }

        $authToken = $user->createToken('gw-applicaion-main-token', ["*"])->plainTextToken;
    
        return response()->json([
            'message' => 'Logged in successfully',
            'user' => $user,
            'token' => $authToken
        ]);
    }

    /**
     * Logout user
     */
    public function logout(Request $request): JsonResponse
    {
        $request->user()->currentAccessToken()->delete();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->json(['message' => 'Logged out successfully']);
    }

    /**
     * Get current user
     */
    public function user(Request $request)
    {
        // return Auth::user();

        if (!Auth::check()) {
            return response()->json(['message' => 'Unauthenticated'], 401);
        }

        return response()->json([
            'user' => Auth::user()
        ]);
    }

}
