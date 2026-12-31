<?php

namespace App\Http\Middleware;

use App\Models\BaseSalary;
use App\Models\Department;
use App\Models\Employees;
use App\Models\EmploymentStatus;
use App\Models\EmploymentType;
use App\Models\JobTitle;
use App\Models\Role;
use App\Models\TransactionType;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $user = Auth::guard('web')->user();

        if ($user instanceof User) {
            $user->loadMissing([
                'employee.employment.jobTitle.department',
                'role',
            ]);
        }

        return [
            ...parent::share($request),

            'auth' => [
                'user' => fn () => $request->user()
                    ? [
                        'user_id' => $request->user()->user_id,
                        'username' => $request->user()->username,
                        'is_active' => $user->is_active,
                        'last_login_at' => $user->last_login_at,
                        'role' => $user->role,
                        'employee' => $user->employee,
                        'banking' => $user->employee?->banking,
                        'documents' => $user->employee?->documents,
                        'employment' => $user->employee?->employment,
                        'salary' => $user->employee?->empSalaries,
                        'increments' => $user->employee?->empSalaries?->increments,
                    ]
                    : null,
            ],

            'appData' => fn () => [
                'departments' => fn () => Department::get(),

                'jobTitles' => fn () => JobTitle::get(),

                'baseSalaries' => fn () => BaseSalary::get(),

                'employeeStatuses' => fn () => EmploymentStatus::get(),

                'employementTypes' => fn () => EmploymentType::get(),

                'roles' => fn () => Role::get(),

                'transaction_types' => fn () => TransactionType::get(),

                'employees' => fn () => Employees::with([
                    'employment',
                ])->get(),
            ],

        ];
    }
}
