<?php

namespace App\Http\Controllers;

use App\Models\BaseSalary;
use App\Models\Employees;
use App\Models\EmploymentStatus;
use App\Models\ErpUsers;
use App\Models\JobTitle;
use App\Models\Role;
use App\Models\Salaries;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Http\Request as HttpRequest;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class EmployeesController extends Controller
{
    private function generateId(
        string $model,
        string $column,
        string $prefix,
        int $digits
    ): string {
        $lastId = $model::where($column, 'like', $prefix.'%')
            ->orderByDesc($column)
            ->value($column);

        $nextNumber = $lastId
            ? ((int) substr($lastId, strlen($prefix))) + 1
            : 1;

        return $prefix.str_pad(
            (string) $nextNumber,
            $digits,
            '0',
            STR_PAD_LEFT
        );
    }

    // Show all employees
    public function index(Request $request)
    {
        if (! $request->has('page')) {
            return redirect()->to(
                $request->fullUrlWithQuery(['page' => 1])
            );
        }

        $search = $request->input('search');

        // Allowed sorting columns
        $allowedSorts = [
            'emp_id',
            'first_name',
            'department',
            'job_title',
            'joining_date',
            'status',
        ];

        $sort = $request->input('sort', 'emp_id');
        $direction = $request->input('direction', 'asc');

        if (! in_array($sort, $allowedSorts)) {
            $sort = 'emp_id';
        }

        if (! in_array($direction, ['asc', 'desc'])) {
            $direction = 'asc';
        }

        $employeeModel = new Employees;

        $jobTitleRelation = $employeeModel->jobTitle();
        $jobTitleModel = $jobTitleRelation->getRelated();

        $departmentRelation = $jobTitleModel->department();
        $departmentModel = $departmentRelation->getRelated();

        $statusRelation = $employeeModel->empStatus();
        $statusModel = $statusRelation->getRelated();

        $employeesQuery = Employees::query()
            ->select('employees.*')
            ->leftJoin(
                $jobTitleModel->getTable().' as jt',
                'jt.'.$jobTitleRelation->getOwnerKeyName(),
                '=',
                'employees.'.$jobTitleRelation->getForeignKeyName()
            )
            ->leftJoin(
                $departmentModel->getTable().' as dept',
                'dept.'.$departmentRelation->getOwnerKeyName(),
                '=',
                'jt.'.$departmentRelation->getForeignKeyName()
            )
            ->leftJoin(
                $statusModel->getTable().' as status',
                'status.'.$statusRelation->getOwnerKeyName(),
                '=',
                'employees.'.$statusRelation->getForeignKeyName()
            )
            ->with([
                'jobTitle.department',
                'empStatus',
            ]);

        // Search
        $employeesQuery->when($search, function ($query, $search) {
            $query->where(function ($q) use ($search) {
                $q->where('employees.emp_id', 'LIKE', "%{$search}%")
                    ->orWhere('employees.first_name', 'LIKE', "%{$search}%")
                    ->orWhere('employees.last_name', 'LIKE', "%{$search}%")
                    ->orWhere('employees.joining_date', 'LIKE', "%{$search}%")
                    ->orWhere('jt.job_title', 'LIKE', "%{$search}%")
                    ->orWhere('dept.dept_name', 'LIKE', "%{$search}%")
                    ->orWhere('status.emp_status', 'LIKE', "%{$search}%");
            });
        });

        // Sorting
        $sortColumns = [
            'emp_id' => 'employees.emp_id',
            'first_name' => 'employees.first_name',
            'department' => 'dept.dept_name',
            'job_title' => 'jt.job_title',
            'joining_date' => 'employees.joining_date',
            'status' => 'status.emp_status',
        ];

        $employees = $employeesQuery
            ->orderBy($sortColumns[$sort], $direction)
            ->paginate(14)
            ->withQueryString();

        $salaries = Salaries::with('baseSalary')->get();
        $base_salaries = BaseSalary::all();
        $job_title = JobTitle::with('department')->get();

        return Inertia::render('employees/index', [
            'employees' => $employees,
            'salaries' => $salaries,
            'base_salaries' => $base_salaries,
            'jobTitles' => $job_title,
            'filters' => [
                'search' => $search,
                'sort' => $sort,
                'direction' => $direction,
            ],
        ]);
    }

    // Show selected employee
    public function show(string $emp_id)
    {
        $employee = Employees::with([
            'jobTitle.department',
            'empStatus',
        ])
            ->where('emp_id', $emp_id)
            ->firstOrFail();

        $salary = Salaries::with('baseSalary')
            ->where('emp_id', $emp_id)
            ->first();

        $emp_status = EmploymentStatus::all();

        return Inertia::render('employees/[emp_id]/index', [
            'employee' => $employee,
            'salary' => $salary,
            'emp_status' => $emp_status,
        ]);
    }

    // Go to add_employee route to add an employee
    public function create()
    {
        $base_salaries = BaseSalary::all();
        $job_title = JobTitle::with('department')->get();

        return Inertia::render('employees/add_employee/index', [
            'base_salaries' => $base_salaries,
            'jobTitles' => $job_title,
        ]);
    }

    // Add an employee
    public function store(HttpRequest $request)
    {
        $validated = $request->validate([
            'first_name' => ['required', 'string', 'max:20'],
            'last_name' => ['required', 'string', 'max:20'],
            'email' => [
                'required',
                'email',
                'max:255',
                'unique:employees,email',
            ],
            'phone' => ['required', 'string', 'max:15'],
            'date_of_birth' => ['required', 'date'],
            'job_title_id' => [
                'required',
                'exists:job_titles,job_title_id',
            ],
            'joining_date' => ['required', 'date'],

            'bs_id' => ['required', 'exists:base_salaries,bs_id'],
            'epf_amount' => ['required', 'numeric', 'min:0'],
            'insurance_amount' => ['required', 'numeric', 'min:0'],
            'final_salary' => ['required', 'numeric', 'min:0'],
            'effective_from' => ['required', 'date'],
        ]);

        DB::transaction(function () use ($validated) {
            $empId = $this->generateId(
                Employees::class,
                'emp_id',
                'EP',
                8
            );
            Employees::create([
                'emp_id' => $empId,
                'first_name' => $validated['first_name'],
                'last_name' => $validated['last_name'],
                'email' => $validated['email'],
                'phone' => $validated['phone'] ?? null,
                'date_of_birth' => $validated['date_of_birth'],
                'job_title_id' => $validated['job_title_id'],
                'joining_date' => $validated['joining_date'],
                'emp_status_id' => 'EMST01',
            ]);

            $roleId = Role::query()
                ->where('role_name', 'Employee')
                ->value('role_id');

            if (! $roleId) {
                throw new \RuntimeException(
                    'The Employee role does not exist.'
                );
            }

            $birthday = Carbon::parse(
                $validated['date_of_birth']
            )->format('Ymd');
            $firstName = Str::ucfirst(
                Str::lower($validated['first_name'])
            );
            $plainPassword = $birthday.$firstName;

            $userId = $this->generateId(
                ErpUsers::class,
                'user_id',
                'USID',
                6
            );

            ErpUsers::create([
                'user_id' => $userId,
                'emp_id' => $empId,
                'username' => $empId,
                'password' => Hash::make($plainPassword),
                'role_id' => $roleId,
                'is_active' => true,
                'last_login_at' => null,
            ]);

            $salaryId = $this->generateId(
                Salaries::class,
                'salary_id',
                'SLID',
                6
            );

            Salaries::create([
                'salary_id' => $salaryId,
                'emp_id' => $empId,
                'bs_id' => $validated['bs_id'],
                'epf_amount' => $validated['epf_amount'],
                'insurance_amount' => $validated['insurance_amount'],
                'final_salary' => $validated['final_salary'],
                'effective_from' => $validated['effective_from'],
            ]);
        });

        return redirect()->back()->with(
            'success',
            'Employee, ERP account, and salary created successfully.'
        );

    }

    // Go to update route to update an employee
    public function edit(string $emp_id)
    {
        $employee = Employees::where('emp_id', $emp_id)
            ->firstOrFail();

        return Inertia::render('employees/[emp_id]/update/index', [
            'employee' => $employee,
        ]);
    }

    // Update an employee
    public function update(HttpRequest $request, string $emp_id)
    {
        $employee = Employees::where('emp_id', $emp_id)
            ->firstOrFail();

        $validated = $request->validate([
            'first_name' => ['sometimes', 'required', 'string', 'max:100'],
            'last_name' => ['sometimes', 'required', 'string', 'max:100'],

            'email' => [
                'sometimes',
                'required',
                'email',
                'max:255',
                Rule::unique('employees', 'email')
                    ->ignore($employee->emp_id, 'emp_id'),
            ],

            'phone' => ['sometimes', 'nullable', 'string', 'max:20'],
            'date_of_birth' => ['sometimes', 'required', 'date'],
            'job_title_id' => [
                'sometimes',
                'required',
                'exists:job_titles,job_title_id',
            ],
            'joining_date' => ['sometimes', 'required', 'date'],
        ]);

        $employee->update($validated);

        return redirect()
            ->back()
            ->with('success', 'Employee details updated successfully.');
    }

    // Update employee employment status
    public function updateStatus(HttpRequest $request, string $emp_id)
    {
        $employee = Employees::where('emp_id', $emp_id)
            ->firstOrFail();

        $statusTable = $employee->empStatus()->getRelated()->getTable();

        $validated = $request->validate([
            'emp_status_id' => [
                'required',
                'string',
                Rule::exists($statusTable, 'emp_status_id'),
            ],
        ]);

        DB::transaction(function () use ($employee, $validated) {

            $statusId = $validated['emp_status_id'];

            $employee->update([
                'emp_status_id' => $statusId,
            ]);

            // Deactivate ERP account for employees who have left
            if (in_array($statusId, ['EMST03', 'EMST04', 'EMST05'], true)) {
                ErpUsers::where('emp_id', $employee->emp_id)
                    ->update(['is_active' => false]);
            }

            // Reactivate ERP account when employee becomes active
            if ($statusId === 'EMST01') {
                ErpUsers::where('emp_id', $employee->emp_id)
                    ->update(['is_active' => true]);
            }
        });

        return redirect()
            ->back()
            ->with('success', 'Employee status updated successfully.');
    }
}
