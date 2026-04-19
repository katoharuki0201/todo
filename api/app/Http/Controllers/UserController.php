<?php

namespace App\Http\Controllers;

use App\Http\Requests\User\UpdateRequest;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\JsonResponse;

class UserController extends Controller
{
    public function update(UpdateRequest $request, int $id): JsonResponse
    {
        /** @var User $user */
        $user = Auth::user();

        if ($user->id !== $id) {
            return response()->json([
                'message' => '自身のユーザー情報のみ編集できます。'
            ], 403);
        }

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
