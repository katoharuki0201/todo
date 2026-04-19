<?php

namespace App\Http\Controllers;

use App\Http\Requests\Task\StoreRequest;
use App\Http\Requests\Task\UpdateRequest;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\JsonResponse;

class TaskController extends Controller
{
    public function index(): JsonResponse
    {
        /** @var User $user */
        $user = Auth::user();
        $tasks = $user->tasks()->get();

        return response()->json([
            'tasks' => $tasks
        ]);
    }

    public function store(StoreRequest $request): JsonResponse
    {
        /** @var User $user */
        $user = Auth::user();

        $task = $user->tasks()->create([
            'title' => $request->title,
        ]);

        return response()->json([
            'message' => 'タスクを追加しました。',
        ]);
    }

    public function update(UpdateRequest $request, int $id): JsonResponse
    {
        /** @var User $user */
        $user = Auth::user();
        $task = $user->tasks()->findOrFail($id);

        if ($task->title === $request->title) {
            return response()->json([
                'message' => '変更内容が現在の値と同じです。'
            ], 422);
        }

        $task->update([
            'title' => $request->title,
        ]);

        return response()->json([
            'message' => 'タスクを更新しました。'
        ]);
    }

    public function toggle(int $id): JsonResponse
    {
        /** @var User $user */
        $user = Auth::user();
        $task = $user->tasks()->findOrFail($id);

        $task->update([
            'completed' => !$task->completed
        ]);

        return response()->json([
            'message' => 'タスクを更新しました。'
        ]);
    }

    public function destroy(int $id): JsonResponse
    {
        /** @var User $user */
        $user = Auth::user();
        $task = $user->tasks()->findOrFail($id);

        $task->delete();

        return response()->json([
            'message' => 'タスクを削除しました。'
        ]);
    }
}
