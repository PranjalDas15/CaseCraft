<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\ErpUsers;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class LoginController extends Controller
{
    /**
     * Display the login page.
     */
    public function index(): Response
    {
        return Inertia::render('auth/login/index');
    }

    /**
     * Authenticate the user.
     */
    public function login(Request $request): RedirectResponse
    {
        $credentials = $request->validate([
            'username' => ['required', 'string'],
            'password' => ['required', 'string'],
        ]);

        $user = ErpUsers::with('employee.employment.empStatus')
            ->where('username', $credentials['username'])
            ->first();

        if (! $user) {
            return back()->withErrors([
                'username' => 'Invalid username or password.',
            ])->onlyInput('username');
        }

        // Check whether the ERP account is active
        if (! $user->is_active) {
            $employmentStatus = $user->employee?->empStatus?->emp_status;

            $message = $employmentStatus
                ? "Your ERP account is inactive. Your employment status is {$employmentStatus}."
                : 'Your ERP account is inactive. Please contact the administrator.';

            return back()->withErrors([
                'username' => $message,
            ])->onlyInput('username');
        }

        if (! Auth::attempt($credentials)) {
            return back()->withErrors([
                'username' => 'Invalid username or password.',
            ])->onlyInput('username');
        }

        $request->session()->regenerate();

        $user->update([
            'last_login_at' => now(),
        ]);

        return redirect()->intended('/');
    }

    /**
     * Log out the authenticated user.
     */
    public function logout(Request $request): RedirectResponse
    {
        Auth::logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('login');
    }
}
