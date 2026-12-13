<?php

namespace App\Http\Controllers\Settings;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class ProfileController extends Controller
{
    public function index(): Response
    {
        $user = Auth::guard('web')->user();

        abort_unless($user, 401);

        /** @var User $user */
        $user->load([
            'employee.employment.jobTitle.department',
            'role',
        ]);

        return Inertia::render('profile/index', [
            'user' => [
                'user_id' => $user->user_id,
                'username' => $user->username,
                'is_active' => $user->is_active,
                'last_login_at' => $user->last_login_at,
                'role' => $user->role,
                'employee' => $user->employee,
            ],
        ]);
    }
}
