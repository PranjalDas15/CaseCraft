import { LucideIcon } from "lucide-react"
import { BaseSalary, Department, Employees, EmploymentStatus, EmploymentType, JobTitle, Role, Salary, TransactionType } from "./tables"
import { PageProps } from '@inertiajs/core';

export interface InertiaProps extends PageProps {
    auth: {
        user: {
            employee: Employees | null;
            salary: Salary | null;
            role: Role | null;
            user_id: string;
            username: string;
        } | null;
    };
    appData: {
        departments: Department[]
        jobTitles: JobTitle[]
        baseSalaries: BaseSalary[]
        employeeStatuses: EmploymentStatus[]
        employementTypes: EmploymentType[]
        roles: Role[]
        transaction_types: TransactionType[]
        employees: Employees[]
    }
}

export type SidebarContent = {
    title: string
    href: string
    icon: LucideIcon
}

//Page settings
export interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

export interface FilterOption {
    label: string;
    value: string;
}

export interface FilterGroup {
    label: string;
    key: string;
    type: "checkbox" | "radio" | "date-range";
    options?: FilterOption[];
}

//Employees
export type EmployeesSortKey =
    | 'emp_id'
    | 'first_name'
    | 'department'
    | 'job_title'
    | 'joining_date'
    | 'action';

//Inventory
export type InventorySortKey =
    | 'product'
    | 'cost'
    | 'quantity'
    | 'valuation'
    | 'created_at'
    | 'created_by'
    | 'reorder_level';

//Products
export type ProductsSortKey =
    | 'product'
    | 'phone'
    | 'material'
    | 'color'
    | 'cost'
    | 'mrp'
    | 'selling_price'
    | 'discount'
    | 'created_at';

export interface EmployeeFormProps {
    emp_image?: File | null,
    first_name?: string,
    last_name?: string,
    gender?: string,
    date_of_birth?: string,
    email?: string,
    phone?: string,
    marital_status?: string,
    blood_group?: string,
    address?: string,
    zip_code?: string,
    state?: string,
    country?: string,

    department_id?: string;
    bs_id?: string,
    job_title_id?: string;
    reporting_manager?: string;
    emp_type_id?: string;
    work_location?: string;
    emp_status_id?: string;
    emp_start_date?: string
    emp_end_date?: string;
    probation_start_date?: string
    probation_end_date?: string;
    notice_start_date?: string;
    notice_end_date?: string;
    leave_start_date?: string;
    leave_end_date?: string;
    effective_from?: string,
    epf_amount?: string,
    insurance_amount?: string,
    final_salary?: string,

    identification_proof_type?: string,
    identification_proof_file?: File | null,
    address_proof_type?: string,
    address_proof_file?: File | null,
    pan_number?: string
    pan_card_file?: File | null,

    bank_name?: string,
    account_holder_name?: string,
    branch_name?: string,
    ifsc_code?: string,
    account_number?: string
}

export interface AddEmployeeProps {
    base_salaries: BaseSalary[]
    jobTitles: JobTitle[]
    dept: Department[]
    status: EmploymentStatus[]
    empType: EmploymentType[]
}
