
import { X } from 'lucide-react';
import { CURRENCY } from '../../../lib/assets';
import { useEmployee } from '@/context/EmployeeContext';

function PopUp() {
    const { employee, salaries, setIsOpenState } = useEmployee();
    const closePopUp = () => {
        setIsOpenState(null);
    }
    const dateOfBirth = employee?.date_of_birth
        ? new Date(employee.date_of_birth).toLocaleDateString()
        : 'N/A';
    const joiningDate = employee?.joining_date
        ? new Date(employee.joining_date).toLocaleDateString()
        : 'N/A'
    const empSalary = salaries?.find((sal) => sal.emp_id === employee?.emp_id);
    return (
        <div className="w-[400px] bg-primary backdrop-blur-md rounded-xl p-4 border border-table-bg-1 dark:border-table-bg-2">
            <div className='flex justify-end'>
                <button onClick={closePopUp} className='cursor-pointer'>
                    <X />
                </button>
            </div>
            <div className='space-y-5'>
                <div className='h-[200px] w-[180px] bg-secondary'>

                </div>
                <div>
                    <h1 className="text-[40px] font-bold ">
                        {employee?.first_name} {employee?.last_name}
                    </h1>
                    <p className='translate-x-2 text-[14px]'>{employee?.job_title?.job_title}</p>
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
                    <p>Status: {employee?.emp_status.emp_status}</p>
                    <p>Date of Joining: {joiningDate}</p>
                    <p>EPF Amount: {CURRENCY} {empSalary?.epf_amount}</p>
                    <p>Insurance Amount: {CURRENCY} {empSalary?.insurance_amount}</p>
                    <p>Salary: {CURRENCY} {empSalary?.final_salary}</p>
                </div>

                <div>

                </div>
            </div>
        </div>
    )
}

export default PopUp