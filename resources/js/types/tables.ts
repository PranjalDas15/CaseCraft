export interface BaseSalary {
    bs_id: string
    job_title_id: string
    base_salary: string
    created_by: string
}

export interface Department {
    dept_id: string
    dept_name: string
    dept_desc: string
}


export interface EmploymentStatus {
    emp_status_id: string;
    emp_status: string;
    created_at: string | Date;
    updated_at: string | Date;
}

export interface EmploymentType {
    emp_type_id: string;
    emp_type: string;
    created_at: string | Date;
    updated_at: string | Date;
}

export interface JobTitle {
    job_title_id: string;
    dept_id: string;
    job_title: string;
    reporting_manager: boolean;
    job_desc: string;
    created_at: string | Date;
    updated_at: string | Date;

    department: Department;
}


export interface Employees {
    emp_id: string;
    emp_image: string | null;
    emp_image_url?: string | null;
    emp_image_size: number | null;
    emp_image_extension: string | null;
    emp_image_uploaded_at?: string;

    first_name: string;
    last_name: string;
    gender: string;
    date_of_birth: string | Date;
    email: string;
    phone: string;

    address: string;
    zip_code: string;
    state: string;
    country: string;

    blood_group: string;
    marital_status: string;

    identity_proof_file_url?: string | null;
    identity_proof_file_size: number | null;
    identity_proof_file_extension: string | null;
    identity_proof_uploaded_at?: string;
    address_proof_file_url?: string | null;
    address_proof_file_size: number | null;
    address_proof_file_extension: string | null;
    address_proof_uploaded_at?: string;
    pan_card_file_url?: string | null;
    pan_card_file_size: number | null;
    pan_card_file_extension: string | null;
    pan_card_uploaded_at?: string;

    created_at: string | Date;
    updated_at: string | Date;

    employment: EmployeesEmployment;
    documents: EmployeeDocuments;
    banking: EmployeeBanking
}

export interface EmployeesEmployment {
    emp_id: string;
    job_title_id: string;
    reporting_manager: string | null;
    emp_type_id: string;
    work_location: string;
    emp_status_id: string;
    emp_start_date: string | Date;
    emp_end_date: string | Date | null;
    probation_start_date: string | Date | null;
    probation_end_date: string | Date | null;
    notice_start_date: string | Date | null;
    notice_end_date: string | Date | null;
    leave_start_date: string | Date | null;
    leave_end_date: string | Date | null;
    suspension_start_date: string | Date | null;
    suspension_end_date: string | Date | null;

    created_at: string | Date;
    updated_at: string | Date;

    job_title?: JobTitle;
    emp_status?: EmploymentStatus;
    employee?: Employees;
    reportingManager?: Employees;
    manager?: Employees;
    emp_type?: EmploymentType
}

export interface EmployeeDocuments {
    emp_id: string;

    identification_proof_type: string;
    identification_proof_file: string | null;
    identification_proof_file_url?: string | null;
    identification_proof_file_size: number | null;
    identification_proof_file_extension: string | null;

    address_proof_type: string;
    address_proof_file: string | null;
    address_proof_file_url?: string | null;
    address_proof_file_size: number | null;
    address_proof_file_extension: string | null;

    pan_number: string;
    pan_card_file: string | null;
    pan_card_file_url?: string | null;
    pan_card_file_size: number | null;
    pan_card_file_extension: string | null;

    created_at: string | Date;
    updated_at: string | Date;

    employee?: Employees;
}

export interface EmployeeBanking {
    emp_id: string;

    bank_name: string;
    account_holder_name: string;
    branch_name: string;
    ifsc_code: string;
    account_number: string;

    created_at: string | Date;
    updated_at: string | Date;

    employee?: Employees;
}


export interface Salary {
    salary_id: string;
    emp_id: string;
    bs_id: string;
    ctc_amount: number;
    epf_amount: number;
    insurance_amount: number;
    final_salary: number;
    effective_from: string | Date;
    created_at: string | Date;
    updated_at: string | Date;

    employee: Employees;
    base_salary: BaseSalary;
    increments?: SalaryIncrement[]
}

export type SalaryRevisionType = 'increment' | 'promotion';

export interface SalaryIncrement {
    increment_id: string;
    salary_id: string;
    revision_type: SalaryRevisionType;

    // if revision type is promotion
    previous_job_title_id: string | null;
    new_job_title_id: string | null;
    previous_bs_id: string | null;
    new_bs_id: string | null;

    // if revision type is increment or promotion
    previous_ctc: number;
    previous_epf: number;
    previous_insurance: number;
    previous_final_salary: number;
    new_ctc: number;
    new_epf: number;
    new_insurance: number;
    new_final_salary: number;

    increment_amount: number;
    increment_perc: number;
    misc_amount: number;

    effective_from: string | Date;
    remark: string | null;

    created_at: string | Date;
    updated_at: string | Date;

    salary?: Salary;
    previous_job_title?: JobTitle | null;
    new_job_title?: JobTitle | null;
}

export interface Role {
    role_id: string;
    role_name: string;
    role_desc: string;
}

export interface ErpUser {
    user_id: string;
    emp_id: string;
    username: string;
    password: string;
    role_id: string;
    is_active: boolean;
    last_login_at: string | Date;
    created_at: string | Date;
    updated_at: string | Date;

    employee: Employees;
    role: Role;
}

export interface Inventory {
    inventory_id: string;
    product_id: string;
    quantity: number;
    reorder_level: number;
    created_by: string;
    created_at: string | Date;
    updated_at: string | Date;

    product: Product;
    erp_user: ErpUser;
}

export interface TransactionType {
    trans_type_id: string;
    trans_type: string;
}

export interface InventoryTransaction {
    transaction_id: string;
    product_id: string;
    trans_type_id: string;
    quantity: number;
    created_by: string;

    product: Product;
    trans_type: TransactionType;
}

export interface Material {
    material_id: string;
    material_name: string;
}

export interface Phone {
    phone_id: string;
    phone_brand: string;
    model_name: string;
    created_at: string | Date;
    updated_at: string | Date;
}

export interface Product {
    product_id: string;
    product_name: string;
    product_desc: string;
    color: string;
    material_id: string;
    phone_id: string;
    cost_price: number;
    mrp: number;
    selling_price: number;
    discount_perc: number;
    created_at: string | Date;
    updated_at: string | Date;

    phone: Phone;
    material: Material;
}

export interface Supplier {
    supplier_id: string;
    supplier_name: string;
    email: string;
    phone: string;
    address: string;
    is_active: boolean;
    created_at: string | Date;
    updated_at: string | Date;
}

export interface PurchaseStatus {
    status_id: string;
    status_name: string;
}

export interface PurchaseOrder {
    purchase_id: string;
    supplier_id: string;
    created_by: string;
    purchase_date: string | Date;
    status_id: string;
    total_amount: number;
    created_at: string | Date;
    updated_at: string | Date;

    supplier: Supplier;
    status: PurchaseStatus;
}

export interface PurchaseOrderItems {
    poi_id: string;
    purchase_id: string;
    product_id: string;
    quantity: number;
    unit_cost: number;
    total_cost: number;
    created_at: string | Date;
    updated_at: string | Date;

    product: Product;
    purchase: PurchaseOrder;
}

export interface Customer {
    customer_id: string;
    full_name: string;
    email: string;
    phone: string;
    address: string;
    created_at: string | Date;
    updated_at: string | Date;
}

export interface OrderItem {
    order_item_id: string;
    order_id: string;
    product_id: string;
    quantity: number;
    unit_price: number;
    total_price: number;
    created_at: string | Date;
    updated_at: string | Date;

    product: Product;
    order: Order;
}

export interface OrderStatus {
    order_status_id: string;
    order_status: string;
}

export interface Order {
    order_id: string;
    customer_id: string;
    order_date: string | Date;
    order_status_id: string;
    total_amount: number;
    created_at: string | Date;
    updated_at: string | Date;

    customer: Customer;
    order_status: OrderStatus;
}

export interface CartItems {
    cart_item_id: string;
    cart_id: string;
    product_id: string;
    quantity: number;
    created_at: string | Date;
    updated_at: string | Date;

    product: Product;
    cart: Cart;
}

export interface Cart {
    cart_id: string;
    customer_id: string;
    total_amount: number;
    created_at: string | Date;
    updated_at: string | Date;

    customer: Customer;
}

export interface WishlistItems {
    wi_id: string;
    wishlist_id: string;
    product_id: string;
    created_at: string | Date;
    updated_at: string | Date;

    product: Product;
    wishlist: Wishlist;
}

export interface Wishlist {
    wishlist_id: string;
    customer_id: string;
    created_at: string | Date;
    updated_at: string | Date;

    customer: Customer;
}