<?php

namespace App\Http\Controllers;

use App\Models\BaseSalary;
use App\Models\Department;
use App\Models\EmployeeBanking;
use App\Models\EmployeeDocument;
use App\Models\EmployeeEmployment;
use App\Models\Employees;
use App\Models\EmployeeStatusHistory;
use App\Models\EmploymentStatus;
use App\Models\EmploymentType;
use App\Models\ErpUsers;
use App\Models\JobTitle;
use App\Models\Role;
use App\Models\Salaries;
use App\Models\SalaryIncrement;
use Carbon\Carbon;
use Illuminate\Filesystem\FilesystemAdapter;
use Illuminate\Http\Request;
use Illuminate\Http\Request as HttpRequest;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use RuntimeException;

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

    private function calculateSalaryBreakdown(float $ctc): array
    {
        $epfPercentage = 10;
        $insurancePercentage = 5;

        $epfAmount = round(($ctc * $epfPercentage) / 100, 2);
        $insuranceAmount = round(($ctc * $insurancePercentage) / 100, 2);

        $finalSalary = round(
            $ctc - $epfAmount - $insuranceAmount,
            2
        );

        return [
            'epf_amount' => $epfAmount,
            'insurance_amount' => $insuranceAmount,
            'final_salary' => $finalSalary,
        ];
    }

    private function formatFileSize(int $bytes): string
    {
        if ($bytes >= 1024 * 1024) {
            return round($bytes / (1024 * 1024), 2).' MB';
        }

        return round($bytes / 1024, 2).' KB';
    }

    private function getFileData(?string $path): array
    {
        $emptyData = [
            'url' => null,
            'size' => null,
            'extension' => null,
            'uploaded_at' => null,
        ];

        if (! $path) {
            return $emptyData;
        }

        try {
            /** @var FilesystemAdapter $s3 */
            $s3 = Storage::disk('s3');

            if (! $s3->exists($path)) {
                return $emptyData;
            }

            return [
                'url' => $s3->temporaryUrl(
                    $path,
                    now()->addMinutes(15)
                ),
                'size' => $this->formatFileSize($s3->size($path)),
                'extension' => strtoupper(
                    pathinfo($path, PATHINFO_EXTENSION)
                ),
                'uploaded_at' => Carbon::createFromTimestamp(
                    $s3->lastModified($path)
                ),
            ];

        } catch (\Throwable $e) {
            report($e);

            return $emptyData;
        }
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

        // Get relationships and their models
        $employmentRelation = $employeeModel->employment();
        $employmentModel = $employmentRelation->getRelated();

        $jobTitleRelation = $employmentModel->jobTitle();
        $jobTitleModel = $jobTitleRelation->getRelated();

        $departmentRelation = $jobTitleModel->department();
        $departmentModel = $departmentRelation->getRelated();

        $statusRelation = $employmentModel->empStatus();
        $statusModel = $statusRelation->getRelated();

        $employeesQuery = Employees::query()
            ->select('employees.*')

            // Employees -> EmployeeEmployment
            ->leftJoin(
                $employmentModel->getTable().' as employment',
                'employment.'.$employmentRelation->getForeignKeyName(),
                '=',
                'employees.'.$employmentRelation->getLocalKeyName()
            )

            // EmployeeEmployment -> JobTitle
            ->leftJoin(
                $jobTitleModel->getTable().' as jt',
                'jt.'.$jobTitleRelation->getOwnerKeyName(),
                '=',
                'employment.'.$jobTitleRelation->getForeignKeyName()
            )

            // JobTitle -> Department
            ->leftJoin(
                $departmentModel->getTable().' as dept',
                'dept.'.$departmentRelation->getOwnerKeyName(),
                '=',
                'jt.'.$departmentRelation->getForeignKeyName()
            )

            // EmployeeEmployment -> EmploymentStatus
            ->leftJoin(
                $statusModel->getTable().' as status',
                'status.'.$statusRelation->getOwnerKeyName(),
                '=',
                'employment.'.$statusRelation->getForeignKeyName()
            )

            ->with([
                'employment.jobTitle.department',
                'employment.empStatus',
            ]);

        // Search
        $employeesQuery->when($search, function ($query, $search) {
            $query->where(function ($q) use ($search) {
                $q->where('employees.emp_id', 'LIKE', "%{$search}%")
                    ->orWhere('employees.first_name', 'LIKE', "%{$search}%")
                    ->orWhere('employees.last_name', 'LIKE', "%{$search}%")
                    ->orWhere('employment.emp_start_date', 'LIKE', "%{$search}%")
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
            'joining_date' => 'employment.emp_start_date',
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
            'employment.jobTitle.department',
            'employment.empStatus',
            'employment.empType',
            'employment.manager',
            'documents',
            'banking',
        ])
            ->where('emp_id', $emp_id)
            ->firstOrFail();

        /** @var FilesystemAdapter $s3 */
        $s3 = Storage::disk('s3');

        // Employee profile image
        $profile = $this->getFileData($employee->emp_image);
        $employee->emp_image_url = $profile['url'];
        $employee->emp_image_uploaded_at = $profile['uploaded_at'];

        // Identity proof document
        $identity = $this->getFileData(
            $employee->documents?->identification_proof_file
        );
        $employee->identity_proof_file_url = $identity['url'];
        $employee->identity_proof_file_size = $identity['size'];
        $employee->identity_proof_file_extension = $identity['extension'];
        $employee->identity_proof_uploaded_at = $identity['uploaded_at'];

        // Address proof document
        $address = $this->getFileData(
            $employee->documents?->address_proof_file
        );
        $employee->address_proof_file_url = $address['url'];
        $employee->address_proof_file_size = $address['size'];
        $employee->address_proof_file_extension = $address['extension'];
        $employee->address_proof_uploaded_at = $address['uploaded_at'];

        // PAN card document
        $pan = $this->getFileData(
            $employee->documents?->pan_card_file
        );

        $employee->pan_card_file_url = $pan['url'];
        $employee->pan_card_file_size = $pan['size'];
        $employee->pan_card_file_extension = $pan['extension'];
        $employee->pan_card_uploaded_at = $pan['uploaded_at'];

        // Salary
        $salary = Salaries::with([
            'baseSalary',
            'increments.previousJobTitle.department',
            'increments.newJobTitle.department',
        ])->where('emp_id', $emp_id)->firstOrFail();

        return Inertia::render('employees/[emp_id]/index', [
            'employee' => $employee,
            'salary' => $salary,
        ]);
    }

    // Go to add_employee route to add an employee
    public function create()
    {
        $base_salaries = BaseSalary::all();
        $dept = Department::all();
        $status = EmploymentStatus::all();
        $empType = EmploymentType::all();
        $job_title = JobTitle::with('department')->get();

        return Inertia::render('employees/add_employee/index', [
            'base_salaries' => $base_salaries,
            'jobTitles' => $job_title,
            'status' => $status,
            'dept' => $dept,
            'empType' => $empType,
        ]);
    }

    // Add an employee
    public function store(HttpRequest $request)
    {
        $validated = $request->validate([
            // personal
            'emp_image' => [
                'required',
                'image',
                'mimes:jpg,jpeg,png,webp',
                'max:300',
            ],
            'first_name' => ['required', 'string', 'max:20'],
            'last_name' => ['required', 'string', 'max:20'],
            'gender' => ['required', 'in:male,female,other'],
            'date_of_birth' => ['required', 'date'],
            'email' => [
                'required',
                'email',
                'max:255',
                'unique:employees,email',
            ],
            'phone' => ['required', 'string', 'max:15'],
            'marital_status' => ['required', 'in:Married,Unmarried,Divorced,Widowed'],
            'blood_group' => ['required', 'string', 'max:4'],
            'address' => ['required', 'string', 'max:255'],
            'zip_code' => ['required', 'string', 'size:6'],
            'state' => ['required', 'string', 'max:255'],
            'country' => ['required', 'string', 'max:255'],

            // employment
            'job_title_id' => [
                'required',
                'exists:job_titles,job_title_id',
            ],
            'reporting_manager' => ['nullable', 'exists:employees,emp_id'],
            'emp_type_id' => ['required', 'exists:employment_type,emp_type_id'],
            'emp_start_date' => ['required', 'date'],
            'emp_end_date' => [
                Rule::requiredIf(fn () => $request->emp_type_id !== 'EMPT01'),
                'nullable',
                'date',
                'after:emp_start_date',
            ],
            'probation_start_date' => ['nullable', 'date', Rule::requiredIf(fn () => $request->emp_status_id === 'EMST06')],
            'probation_end_date' => ['nullable', 'date', 'after:probation_start_date', Rule::requiredIf(fn () => $request->emp_status_id === 'EMST06')],
            'notice_start_date' => ['nullable', 'date', Rule::requiredIf(fn () => $request->emp_status_id === 'EMST07')],
            'notice_end_date' => ['nullable', 'date', 'after:notice_start_date', Rule::requiredIf(fn () => $request->emp_status_id === 'EMST07')],
            'leave_start_date' => ['nullable', 'date', Rule::requiredIf(fn () => $request->emp_status_id === 'EMST02')],
            'leave_end_date' => ['nullable', 'date', 'after:leave_start_date', Rule::requiredIf(fn () => $request->emp_status_id === 'EMST02')],
            'work_location' => ['required', 'in:Remote,Office,Hybrid'],
            'emp_status_id' => ['required', 'exists:employment_statuses,emp_status_id'],

            // documnentation
            'identification_proof_type' => [
                'required',
                'in:aadhaar,driving_licence,voter_id,passport',
            ],
            'identification_proof_file' => [
                'required',
                'file',
                'mimes:pdf',
                'max:300',
            ],
            'address_proof_type' => [
                'required',
                'in:aadhaar,driving_licence,voter_id,passport',
            ],
            'address_proof_file' => [
                'required',
                'file',
                'mimes:pdf',
                'max:300',
            ],
            'pan_number' => ['required', 'string', 'size:10', 'regex:/^[A-Z]{5}[0-9]{4}[A-Z]$/'],
            'pan_card_file' => [
                'required',
                'file',
                'mimes:pdf',
                'max:300',
            ],

            // banking
            'bank_name' => ['required', 'string', 'max:255'],
            'account_holder_name' => ['required', 'string', 'max:255'],
            'branch_name' => ['required', 'string', 'max:255'],
            'ifsc_code' => ['required', 'string', 'size:11'],
            'account_number' => ['required', 'string', 'max:20'],

            // salary
            'bs_id' => ['required', 'exists:base_salaries,bs_id'],
            'ctc_amount' => ['required', 'numeric', 'gt:0'],
            'effective_from' => ['required', 'date'],
        ]);

        $empImagePath = null;
        $identityProofPath = null;
        $addressProofPath = null;
        $panCardPath = null;

        try {
            DB::transaction(function () use ($validated, $request, &$empImagePath, &$identityProofPath, &$addressProofPath, &$panCardPath) {
                $empId = $this->generateId(
                    Employees::class,
                    'emp_id',
                    'EP',
                    8
                );

                if ($request->hasFile('emp_image')) {
                    $file = $request->file('emp_image');
                    $extension = $file->extension();
                    $empImagePath = $request->file('emp_image')
                        ->storeAs("employees/{$empId}", "profile.{$extension}", 's3');
                }
                if (! $empImagePath) {
                    throw new RuntimeException('Employee image upload failed.');
                }
                if ($request->hasFile('identification_proof_file')) {
                    $file = $request->file('identification_proof_file');
                    $extension = $file->extension();
                    $fileName = match ($validated['identification_proof_type']) {
                        'aadhaar' => "identity_aadhaar.{$extension}",
                        'driving_licence' => "identity_licence.{$extension}",
                        'voter_id' => "identity_voter_id.{$extension}",
                        'passport' => "identity_passport.{$extension}"
                    };
                    $identityProofPath = $file->storeAs(
                        "employees/{$empId}/documents",
                        $fileName,
                        's3'
                    );
                }
                if (! $identityProofPath) {
                    throw new RuntimeException('Identification proof upload failed.');
                }
                if ($request->hasFile('address_proof_file')) {
                    $file = $request->file('address_proof_file');
                    $extension = $file->extension();
                    $fileName = match ($validated['address_proof_type']) {
                        'aadhaar' => "address_aadhaar.{$extension}",
                        'driving_licence' => "address_licence.{$extension}",
                        'voter_id' => "address_voter_id.{$extension}",
                        'passport' => "address_passport.{$extension}"
                    };
                    $addressProofPath = $file->storeAs(
                        "employees/{$empId}/documents",
                        $fileName,
                        's3'
                    );
                }
                if (! $addressProofPath) {
                    throw new RuntimeException('Address proof upload failed.');
                }

                if ($request->hasFile('pan_card_file')) {
                    $file = $request->file('pan_card_file');
                    $extension = $file->extension();
                    $panCardPath = $file->storeAs(
                        "employees/{$empId}/documents",
                        "pan_card.{$extension}",
                        's3'
                    );
                }
                if (! $panCardPath) {
                    throw new RuntimeException('PAN Card upload failed.');
                }
                // Create Employees
                Employees::create([
                    'emp_id' => $empId,
                    'emp_image' => $empImagePath,
                    'first_name' => $validated['first_name'],
                    'last_name' => $validated['last_name'],
                    'gender' => $validated['gender'],
                    'date_of_birth' => $validated['date_of_birth'],
                    'email' => $validated['email'],
                    'phone' => $validated['phone'] ?? null,
                    'marital_status' => $validated['marital_status'],
                    'blood_group' => $validated['blood_group'],
                    'address' => $validated['address'],
                    'zip_code' => $validated['zip_code'],
                    'state' => $validated['state'],
                    'country' => $validated['country'],
                ]);

                // Create EmployeeEmployment
                EmployeeEmployment::create([
                    'emp_id' => $empId,
                    'job_title_id' => $validated['job_title_id'],
                    'reporting_manager' => $validated['reporting_manager'] ?? null,
                    'emp_type_id' => $validated['emp_type_id'],
                    'emp_start_date' => $validated['emp_start_date'],
                    'emp_end_date' => $validated['emp_end_date'] ?? null,
                    'probation_start_date' => $validated['probation_start_date'] ?? null,
                    'probation_end_date' => $validated['probation_end_date'] ?? null,
                    'notice_start_date' => $validated['notice_start_date'] ?? null,
                    'notice_end_date' => $validated['notice_end_date'] ?? null,
                    'leave_start_date' => $validated['leave_start_date'] ?? null,
                    'leave_end_date' => $validated['leave_end_date'] ?? null,
                    'work_location' => $validated['work_location'],
                    'emp_status_id' => $validated['emp_status_id'],
                ]);

                // Create EmployeeDocument
                EmployeeDocument::create([
                    'emp_id' => $empId,
                    'identification_proof_type' => $validated['identification_proof_type'],
                    'identification_proof_file' => $identityProofPath,
                    'address_proof_type' => $validated['address_proof_type'],
                    'address_proof_file' => $addressProofPath,
                    'pan_number' => $validated['pan_number'],
                    'pan_card_file' => $panCardPath,
                ]);

                // Create EmployeeBanking
                EmployeeBanking::create([
                    'emp_id' => $empId,
                    'bank_name' => $validated['bank_name'],
                    'account_holder_name' => $validated['account_holder_name'],
                    'account_number' => $validated['account_number'],
                    'branch_name' => $validated['branch_name'],
                    'ifsc_code' => $validated['ifsc_code'],
                ]);

                // Create ERPUser

                $roleId = Role::query()
                    ->where('role_name', 'Employee')
                    ->value('role_id');

                if (! $roleId) {
                    throw new RuntimeException(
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

                // Create Salary

                $salaryId = $this->generateId(
                    Salaries::class,
                    'salary_id',
                    'SLID',
                    6
                );

                $ctc = (float) $validated['ctc_amount'];

                $breakdown = $this->calculateSalaryBreakdown($ctc);

                $epf_amount = $breakdown['epf_amount'];
                $insurance_amount = $breakdown['insurance_amount'];
                $final_salary = $breakdown['final_salary'];

                Salaries::create([
                    'salary_id' => $salaryId,
                    'emp_id' => $empId,
                    'bs_id' => $validated['bs_id'],
                    'ctc_amount' => $validated['ctc_amount'],
                    'epf_amount' => $epf_amount,
                    'insurance_amount' => $insurance_amount,
                    'final_salary' => $final_salary,
                    'effective_from' => $validated['effective_from'],
                ]);
            });
        } catch (\Throwable $e) {
            $paths = array_filter([
                $empImagePath,
                $identityProofPath,
                $addressProofPath,
                $panCardPath,
            ]);

            foreach ($paths as $path) {
                Storage::disk('s3')->delete($path);
            }

            throw $e;
        }

        return redirect()->back()->with(
            'success',
            'Employee, ERP account, and salary created successfully.'
        );

    }

    // Go to update route to update an employee
    public function edit(Request $request, string $emp_id)
    {
        $employee = Employees::with([
            'employment.jobTitle.department',
            'employment.empStatus',
            'employment.empType',
            'documents',
            'banking',
        ])
            ->where('emp_id', $emp_id)
            ->firstOrFail();

        // Profile Picture
        $profile = $this->getFileData($employee->emp_image);
        $employee->emp_image_url = $profile['url'];
        $employee->emp_image_size = $profile['size'];
        $employee->emp_image_extension = $profile['extension'];
        $employee->emp_image_uploaded_at = $profile['uploaded_at'];

        $salary = Salaries::with([
            'baseSalary',
            'increments.previousJobTitle',
            'increments.newJobTitle',
        ])->where('emp_id', $emp_id)->firstOrFail();

        $updateType = $request->query('type', 'employee');

        if (! in_array($updateType, ['employee', 'salary'], true)) {
            abort(400, 'Invalid update type');
        }

        return Inertia::render('employees/[emp_id]/update/index', [
            'employee' => $employee,
            'salary' => $salary,
            'updateType' => $updateType,
        ]);
    }

    public function update(Request $request, string $emp_id)
    {
        $employee = Employees::with([
            'employment',
            'documents',
            'banking',
        ])->where('emp_id', $emp_id)->firstOrFail();

        $validated = $request->validate([

            // EMPLOYEES TABLE
            'first_name' => ['sometimes', 'required', 'string', 'max:100'],
            'last_name' => ['sometimes', 'required', 'string', 'max:100'],
            'gender' => ['sometimes', 'required', 'string'],
            'date_of_birth' => ['sometimes', 'required', 'date'],
            'email' => [
                'sometimes',
                'required',
                'email',
                'max:255',
                Rule::unique('employees', 'email')
                    ->ignore($employee->emp_id, 'emp_id'),
            ],
            'phone' => ['sometimes', 'nullable', 'string', 'max:20'],
            'address' => ['sometimes', 'nullable', 'string'],
            'zip_code' => ['sometimes', 'nullable', 'string', 'max:20'],
            'state' => ['sometimes', 'nullable', 'string', 'max:100'],
            'country' => ['sometimes', 'nullable', 'string', 'max:100'],
            'blood_group' => ['sometimes', 'nullable', 'string', 'max:10'],
            'marital_status' => ['sometimes', 'nullable', 'string', 'max:50'],

            'emp_image' => [
                'sometimes', 'nullable', 'image',
                'mimes:jpg,jpeg,png,webp', 'max:300',
            ],

            // EMPLOYEE_EMPLOYMENTS TABLE
            'reporting_manager' => [
                'sometimes', 'nullable',
                'exists:employees,emp_id',
            ],
            'emp_type_id' => [
                'sometimes', 'required',
                'exists:employment_type,emp_type_id',
            ],
            'work_location' => ['sometimes', 'nullable', 'string', 'max:255'],

            'emp_start_date' => ['sometimes', 'required', 'date'],
            'emp_end_date' => ['sometimes', 'nullable', 'date', 'after_or_equal:emp_start_date'],

            'probation_start_date' => ['sometimes', 'nullable', 'date', 'after_or_equal:emp_start_date'],
            'probation_end_date' => [
                'sometimes', 'nullable', 'date',
                'after_or_equal:probation_start_date',
            ],

            'leave_start_date' => ['sometimes', 'nullable', 'date', 'after_or_equal:emp_start_date'],
            'leave_end_date' => [
                'sometimes', 'nullable', 'date',
                'after_or_equal:leave_start_date',
            ],

            'suspension_start_date' => ['sometimes', 'nullable', 'date', 'after_or_equal:emp_start_date'],
            'suspension_end_date' => [
                'sometimes', 'nullable', 'date',
                'after_or_equal:suspension_start_date',
            ],

            'notice_start_date' => ['sometimes', 'nullable', 'date', 'after_or_equal:emp_start_date'],
            'notice_end_date' => [
                'sometimes', 'nullable', 'date',
                'after_or_equal:notice_start_date',
            ],

            'emp_status_id' => [
                'sometimes', 'required',
                'exists:employment_statuses,emp_status_id',
            ],

            'status_effective_from' => [
                'sometimes', 'nullable', 'date',
            ],
            'status_remarks' => [
                'sometimes', 'nullable', 'string', 'max:1000',
            ],

            // EMPLOYEE_DOCUMENTS TABLE
            'identification_proof_type' => [
                'sometimes', 'nullable', 'string', 'max:100',
            ],
            'identification_proof_file' => [
                'sometimes', 'nullable', 'file',
                'mimes:jpg,jpeg,png,pdf,webp', 'max:300',
            ],

            'address_proof_type' => [
                'sometimes', 'nullable', 'string', 'max:100',
            ],
            'address_proof_file' => [
                'sometimes', 'nullable', 'file',
                'mimes:jpg,jpeg,png,pdf,webp', 'max:300',
            ],

            'pan_number' => [
                'sometimes', 'nullable', 'string', 'max:20',
            ],
            'pan_card_file' => [
                'sometimes', 'nullable', 'file',
                'mimes:jpg,jpeg,png,pdf,webp', 'max:300',
            ],

            // EMPLOYEE_BANKING TABLE
            'bank_name' => ['sometimes', 'nullable', 'string', 'max:150'],
            'account_holder_name' => ['sometimes', 'nullable', 'string', 'max:150'],
            'branch_name' => ['sometimes', 'nullable', 'string', 'max:150'],
            'ifsc_code' => ['sometimes', 'nullable', 'string', 'max:20'],
            'account_number' => ['sometimes', 'nullable', 'string', 'max:50'],
        ]);

        $newFiles = [];
        $oldFiles = [];

        try {
            DB::transaction(function () use (
                $request,
                $employee,
                $validated,
                &$newFiles,
                &$oldFiles
            ) {
                $employment = $employee->employment()
                    ->lockForUpdate()
                    ->firstOrFail();

                /*
                 * 1. UPDATE EMPLOYEES
                 */

                $employeeFields = [
                    'first_name',
                    'last_name',
                    'gender',
                    'date_of_birth',
                    'email',
                    'phone',
                    'address',
                    'zip_code',
                    'state',
                    'country',
                    'blood_group',
                    'marital_status',
                ];

                $employeeData = Arr::only($validated, $employeeFields);

                // Profile image
                if ($request->hasFile('emp_image')) {
                    $file = $request->file('emp_image');
                    $extension = $file->extension();

                    $path = $file->storeAs(
                        "employees/{$employee->emp_id}",
                        "profile.{$extension}",
                        's3'
                    );

                    if (! $path) {
                        throw new RuntimeException('Employee image upload failed.');
                    }

                    $newFiles[] = $path;

                    if ($employee->emp_image && $employee->emp_image !== $path) {
                        $oldFiles[] = $employee->emp_image;
                    }

                    $employeeData['emp_image'] = $path;
                }

                if (! empty($employeeData)) {
                    $employee->update($employeeData);
                }
                /*
                                 * 2. UPDATE EMPLOYEE_EMPLOYMENTS
                                 */

                $employmentFields = [
                    'reporting_manager',
                    'emp_type_id',
                    'work_location',
                    'emp_start_date',
                    'emp_end_date',
                    'probation_start_date',
                    'probation_end_date',
                    'suspension_start_date',
                    'suspension_end_date',
                    'notice_start_date',
                    'notice_end_date',
                    'leave_start_date',
                    'leave_end_date',
                ];

                $employmentData = Arr::only($validated, $employmentFields);

                if (! empty($employmentData)) {
                    $employment->update($employmentData);
                }

                /*
                 * 3. EMPLOYMENT STATUS HISTORY
                 */
                if (array_key_exists('emp_status_id', $validated)) {
                    $newStatusId = (string) $validated['emp_status_id'];
                    $oldStatusId = (string) $employment->emp_status_id;

                    if ($newStatusId !== $oldStatusId) {
                        $oldStatus = EmploymentStatus::where(
                            'emp_status_id',
                            $oldStatusId
                        )->value('emp_status');

                        $newStatus = EmploymentStatus::where(
                            'emp_status_id',
                            $newStatusId
                        )->value('emp_status');

                        // Enforce the allowed employment-status transitions.
                        $allowedTransitions = [
                            'Active' => [
                                'On Probation',
                                'On Leave',
                                'Suspended',
                                'Notice Period',
                                'Resigned',
                                'Terminated',
                                'Retired',
                            ],
                            'On Probation' => ['Active'],
                            'On Leave' => ['Active'],
                            'Suspended' => ['Active'],
                            'Notice Period' => ['Resigned'],
                            'Resigned' => [],
                            'Terminated' => [],
                            'Retired' => [],
                        ];
                        if (! in_array($newStatus, $allowedTransitions[$oldStatus] ?? [], true)) {
                            throw ValidationException::withMessages([
                                'emp_status_id' => "Cannot change employment status from {$oldStatus} to {$newStatus}.",
                            ]);
                        }

                        // Active requires a manually entered effective date.
                        // Notice Period -> Resigned uses the declared notice end date.
                        $effectiveDate = match ([$oldStatus, $newStatus]) {
                            ['Notice Period', 'Resigned'] => $validated['notice_end_date']
                                ?? $employment->notice_end_date,

                            default => match ($newStatus) {
                                'Active' => $validated['status_effective_from'] ?? null,
                                'On Probation' => $validated['probation_start_date'] ?? null,
                                'On Leave' => $validated['leave_start_date'] ?? null,
                                'Suspended' => $validated['suspension_start_date'] ?? null,
                                'Notice Period' => $validated['notice_start_date'] ?? null,
                                'Resigned', 'Terminated', 'Retired' => $validated['emp_end_date'] ?? null,
                                default => null,
                            },
                        };

                        if (empty($effectiveDate)) {
                            throw ValidationException::withMessages([
                                'emp_status_id' => 'Please provide the appropriate effective date for the selected employment status.',
                            ]);
                        }

                        $effectiveFrom = Carbon::parse($effectiveDate)->startOfDay();

                        $previousHistory = EmployeeStatusHistory::where(
                            'emp_id',
                            $employee->emp_id
                        )
                            ->whereNull('effective_to')
                            ->lockForUpdate()
                            ->latest('effective_from')
                            ->first();
                        if (
                            $previousHistory &&
                            $effectiveFrom->lessThanOrEqualTo(
                                Carbon::parse($previousHistory->effective_from)->startOfDay()
                            )
                        ) {
                            throw ValidationException::withMessages([
                                'emp_status_id' => 'The effective date must be after the previous status start date.',
                            ]);
                        }

                        // When moving from a temporary status to Active, shorten
                        // its declared end-date field to the day before Active begins.
                        // Do not apply this rule to Notice Period.
                        if ($newStatus === 'Active' && $oldStatus !== 'Notice Period') {
                            $previousEndDateField = match ($oldStatus) {
                                'On Probation' => 'probation_end_date',
                                'On Leave' => 'leave_end_date',
                                'Suspended' => 'suspension_end_date',
                                default => null,
                            };

                            if (
                                $previousEndDateField &&
                                ! empty($employment->{$previousEndDateField})
                            ) {
                                $employment->update([
                                    $previousEndDateField => $effectiveFrom
                                        ->copy()
                                        ->subDay()
                                        ->toDateString(),
                                ]);
                            }
                        }

                        // Close the previous history one day before the new status starts.
                        if ($previousHistory) {
                            $previousHistory->update([
                                'effective_to' => $effectiveFrom
                                    ->copy()
                                    ->subDay()
                                    ->toDateString(),
                            ]);
                        }

                        $esh_id = $this->generateId(
                            EmployeeStatusHistory::class,
                            'esh_id',
                            'EMSH',
                            8
                        );
                        EmployeeStatusHistory::create([
                            'esh_id' => $esh_id,
                            'emp_id' => $employee->emp_id,
                            'emp_status_id' => $newStatusId,
                            'effective_from' => $effectiveFrom->toDateString(),
                            'effective_to' => null,
                            'remarks' => $validated['status_remarks'] ?? null,
                        ]);

                        // Keep the current employment status in sync with the new history.
                        $employment->update([
                            'emp_status_id' => $newStatusId,
                        ]);
                    }
                }

                /*
                 * 4. UPDATE EMPLOYEE_DOCUMENTS
                 */
                $documentFields = [
                    'identification_proof_type',
                    'address_proof_type',
                    'pan_number',
                ];

                $documentData = Arr::only($validated, $documentFields);

                $documentFiles = [
                    'identification_proof_file',
                    'address_proof_file',
                    'pan_card_file',
                ];

                foreach ($documentFiles as $field) {
                    if (! $request->hasFile($field)) {
                        continue;
                    }

                    $file = $request->file($field);

                    $filename = Str::uuid().'.'.$file->getClientOriginalExtension();

                    $path = $file->storeAs(
                        "employees/{$employee->emp_id}/documents",
                        $filename,
                        's3'
                    );

                    $newFiles[] = $path;

                    $oldPath = $employee->documents?->{$field};

                    if ($oldPath) {
                        $oldFiles[] = $oldPath;
                    }

                    $documentData[$field] = $path;
                }

                if (! empty($documentData)) {
                    $employee->documents()->updateOrCreate(
                        ['emp_id' => $employee->emp_id],
                        $documentData
                    );
                }

                /*
                 * 5. UPDATE EMPLOYEE_BANKING
                 */

                $bankingFields = [
                    'bank_name',
                    'account_holder_name',
                    'branch_name',
                    'ifsc_code',
                    'account_number',
                ];

                $bankingData = Arr::only($validated, $bankingFields);

                if (! empty($bankingData)) {
                    $employee->banking()->updateOrCreate(
                        ['emp_id' => $employee->emp_id],
                        $bankingData
                    );
                }
            });

            // Delete replaced S3 files only after DB transaction succeeds
            foreach (array_unique($oldFiles) as $oldPath) {
                Storage::disk('s3')->delete($oldPath);
            }

        } catch (\Throwable $e) {

            // Remove newly uploaded files if the transaction fails
            foreach ($newFiles as $newPath) {
                Storage::disk('s3')->delete($newPath);
            }

            throw $e;
        }

        return redirect()
            ->back()
            ->with('success', 'Employee details updated successfully.');
    }

    public function updateSalary(Request $request, string $emp_id)
    {
        $validated = $request->validate([
            'revision_type' => [
                'required',
                'in:increment,promotion',
            ],
            'increment_amount' => [
                'required_if:revision_type,increment',
                'nullable',
                'numeric',
                'min:0',
            ],
            'increment_perc' => [
                'required_if:revision_type,increment',
                'nullable',
                'numeric',
                'min:0',
            ],

            'bs_id' => [
                'required_if:revision_type,promotion',
                'nullable',
                'exists:base_salaries,bs_id',
            ],

            'new_job_title_id' => [
                'required_if:revision_type,promotion',
                'nullable',
                'exists:job_titles,job_title_id',
            ],

            'effective_from' => [
                'required',
                'date',
            ],

            'remark' => [
                'nullable',
                'string',
                'max:1000',
            ],
        ]);

        DB::transaction(function () use ($emp_id, $validated) {

            // Lock current salary
            $salary = Salaries::where('emp_id', $emp_id)
                ->lockForUpdate()
                ->firstOrFail();

            // Lock current employment
            $employment = DB::table('employee_employments')
                ->where('emp_id', $emp_id)
                ->lockForUpdate()
                ->first();

            if (! $employment) {
                throw ValidationException::withMessages([
                    'emp_id' => 'Employee employment record not found.',
                ]);
            }

            // Allow salary updates only for Active or On Leave employees

            $allowedStatuses = ['Active', 'On Leave'];

            $status = EmploymentStatus::where(
                'emp_status_id',
                $employment->emp_status_id
            )->value('emp_status');

            if (! in_array($status, $allowedStatuses, true)) {
                throw ValidationException::withMessages([
                    'emp_id' => 'Salary can only be updated for employees with Active or On Leave status.',
                ]);
            }

            // Previous salary details
            $previousCtc = (float) $salary->ctc_amount;
            $previousEpf = (float) $salary->epf_amount;
            $previousInsurance = (float) $salary->insurance_amount;
            $previousFinalSalary = (float) $salary->final_salary;

            $previousJobTitleId = $employment->job_title_id;
            $previousBsId = $salary->bs_id;

            // New salary details
            $revisionType = $validated['revision_type'];

            if ($revisionType === 'increment') {

                $newCtc = $previousCtc + (float) $validated['increment_amount'];

                $newBsId = $previousBsId;
                $newJobTitleId = $previousJobTitleId;

            } else {

                $newBsId = $validated['bs_id'];
                $newJobTitleId = $validated['new_job_title_id'];

                $baseSalary = BaseSalary::where('bs_id', $newBsId)
                    ->where('job_title_id', $newJobTitleId)
                    ->first();

                if (! $baseSalary) {
                    throw ValidationException::withMessages([
                        'bs_id' => 'The selected base salary does not match the selected job title.',
                    ]);
                }

                $newCtc = (float) $baseSalary->base_salary;

                if ($newCtc <= 0) {
                    throw ValidationException::withMessages([
                        'bs_id' => 'The selected base salary is invalid.',
                    ]);
                }
            }

            // Validate revision type against job title
            if (
                $revisionType === 'promotion' &&
                $newJobTitleId === $previousJobTitleId
            ) {
                throw ValidationException::withMessages([
                    'new_job_title_id' => 'Select a different job title for a promotion.',
                ]);
            }

            if (
                $revisionType === 'increment' &&
                $newJobTitleId !== $previousJobTitleId
            ) {
                throw ValidationException::withMessages([
                    'new_job_title_id' => 'Job title cannot change during a salary increment.',
                ]);
            }

            $breakdown = $this->calculateSalaryBreakdown($newCtc);

            $newEpf = $breakdown['epf_amount'];
            $newInsurance = $breakdown['insurance_amount'];
            $newFinalSalary = $breakdown['final_salary'];

            // Calculate increment based on CTC
            $incrementAmount = round(
                $newCtc - $previousCtc,
                2
            );

            $incrementPercentage = $previousCtc > 0
                ? round(($incrementAmount / $previousCtc) * 100, 2)
                : 0;

            // Update current salary
            $salary->update([
                'bs_id' => $newBsId,
                'ctc_amount' => $newCtc,
                'epf_amount' => $newEpf,
                'insurance_amount' => $newInsurance,
                'final_salary' => $newFinalSalary,
                'effective_from' => $validated['effective_from'],
            ]);

            // Update job title only when there is a promotion
            if ($revisionType === 'promotion') {
                DB::table('employee_employments')
                    ->where('emp_id', $emp_id)
                    ->update([
                        'job_title_id' => $newJobTitleId,
                        'updated_at' => now(),
                    ]);
            }

            $increment_id = $this->generateId(
                SalaryIncrement::class,
                'increment_id',
                $revisionType === 'promotion' ? 'PRSAL' : 'INSAL',
                8);

            // Store salary revision history
            SalaryIncrement::create([
                'increment_id' => $increment_id,
                'salary_id' => $salary->salary_id,

                'revision_type' => $revisionType,

                'previous_job_title_id' => $previousJobTitleId,
                'new_job_title_id' => $newJobTitleId,

                'previous_bs_id' => $previousBsId,
                'new_bs_id' => $newBsId,

                'previous_ctc' => $previousCtc,
                'previous_epf' => $previousEpf,
                'previous_insurance' => $previousInsurance,
                'previous_final_salary' => $previousFinalSalary,

                'new_ctc' => $newCtc,
                'new_epf' => $newEpf,
                'new_insurance' => $newInsurance,
                'new_final_salary' => $newFinalSalary,

                'increment_amount' => $incrementAmount,
                'increment_perc' => $incrementPercentage,

                'effective_from' => $validated['effective_from'],
                'remark' => $validated['remark'] ?? null,
            ]);
        });

        return redirect()
            ->back()
            ->with('success', 'Salary updated successfully.');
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
