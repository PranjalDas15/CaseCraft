
import { X } from 'lucide-react';
import { CURRENCY } from '../../lib/assets';
import { useEmployee } from '@/context/EmployeeContext';
import PopUpLayout from '@/layouts/PopUpLayout';

function EmployeeDetails() {
    const { employee, salaries, setIsOpenState } = useEmployee();
    const onUpdate = () => {
        setIsOpenState('edit employee');
    }
    const dateOfBirth = employee?.date_of_birth
        ? new Date(employee.date_of_birth).toLocaleDateString()
        : 'N/A';
    const joiningDate = employee?.joining_date
        ? new Date(employee.joining_date).toLocaleDateString()
        : 'N/A'
    const empSalary = salaries?.find((sal) => sal.emp_id === employee?.emp_id);

    return (
        <PopUpLayout>
            <div className='space-y-5'>
                <div className='h-[200px] w-[180px] bg-secondary'>

                </div>
                <div className='w-[400px] px-2'>
                    <h1 className="text-[40px] font-bold ">
                        {employee?.first_name} {employee?.last_name}
                    </h1>
                    <p className='text-[14px]'>{employee?.job_title?.job_title}</p>
                </div>


                <div className='bg-secondary/40 rounded-xl p-2'>
                    <h2 className='border-b font-semibold'>Personal Detals</h2>
                    <p>Email: {employee?.email}</p>
                    <p>Phone: {employee?.phone}</p>
                    <p>DOB: {dateOfBirth}</p>
                </div>

                <div className='bg-secondary/40 rounded-xl p-2'>
                    <h2 className='border-b font-semibold'>Employment Detals</h2>
                    <p>ID: {employee?.emp_id}</p>
                    <p>Department: {employee?.job_title?.department?.dept_name}</p>
                    <p>Status: {employee?.emp_status.emp_status}</p>
                    <p>Date of Joining: {joiningDate}</p>
                    <p>CTC Amount: {CURRENCY} {empSalary?.base_salary?.base_salary}</p>
                    <p>EPF Amount: {CURRENCY} {empSalary?.epf_amount}</p>
                    <p>Insurance Amount: {CURRENCY} {empSalary?.insurance_amount}</p>
                    <p>Salary: {CURRENCY} {empSalary?.final_salary}</p>
                </div>

                <div>
                    <button onClick={onUpdate} className='px-4 py-2 font-semibold bg-sky-200 hover:bg-sky-300 dark:bg-slate-600 dark:hover:bg-slate-500 rounded-full flex items-center justify-center hover:drop-shadow-lg transition-all transition-setting-1 cursor-pointer'>
                        Update
                    </button>
                </div>
            </div>
        </PopUpLayout>
    )
}

export default EmployeeDetails