<?php

namespace App\Http\Controllers;

use App\Http\Requests\User\UpdateRequest;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\JsonResponse;

class UserController extends Controller
{
    public function show(): JsonResponse
    {
        /** @var User $user */
        $user = Auth::user();

        return response()->json([
            'user' => [
                'id' => $user->id,
                'email' => $user->email,
                'name' => $user->name
            ]
        ]);
    }

    public function update(UpdateRequest $request): JsonResponse
    {
        /** @var User $user */
        $user = Auth::user();

        if ($user->name === $request->name) {
            return response()->json([
                'message' => '変更内容が現在の値と同じです。'
            ], 422);
        }

        $user->name = $request->name;
        $user->save();

        return response()->json([
            'user' => [
                'id' => $user->id,
                'email' => $user->email,
                'name' => $user->name
            ]
        ]);
    }
}
