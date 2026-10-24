
import { X } from 'lucide-react';
import { CURRENCY } from '../../lib/assets';
import { useEmployee } from '@/context/EmployeeContext';
import PopUpLayout from '@/layouts/PopUpLayout';
import UpdateForm from './UpdateForm';

interface TextProps {
    head: string
    body: string | undefined
}

function Text({ head, body }: TextProps) {
    return (
        <div className='h-full w-full'>
            <p className='text-[15px] leading-[16px]'>{body}</p>
            <h3 className='text-[10px] font-semibold'>{head}</h3>
        </div>
    )
}

function EmployeeDetails() {
    const { employee, salaries, isOpenState, setIsOpenState, buttonState, setButtonState } = useEmployee();

    const empSalary = salaries?.find((sal) => sal.emp_id === employee?.emp_id);

    const closePopUp = () => {
        setIsOpenState(null);
        setButtonState(null);
    }

    const handleUpdate = () => {
        setButtonState('update');
    };

    const handleSalaryIncrement = () => {
        setButtonState('increment');
    };
    return (
        <div className='flex gap-2'>
            <PopUpLayout closePopUp={closePopUp}>
                <div className='space-y-5'>
                    <div className='flex items-center'>
                        <div className='h-[200px] w-[180px] bg-secondary'>

                        </div>
                    </div>
                    <div className='w-[400px] px-2'>
                        <h1 className="text-[40px] font-bold leading-[46px]">
                            {employee?.emp_id}
                        </h1>
                    </div>


                    <div className='space-y-1'>
                        <h2 className='font-semibold px-2'>Personal Details</h2>
                        <div className='bg-secondary/40 rounded-xl grid grid-cols-2 gap-2 p-2'>
                            <Text head='Name' body={`${employee?.first_name ?? ''} ${employee?.last_name ?? ''}`.trim()} />
                            <Text head='Email' body={employee?.email} />
                            <Text head='Phone' body={employee?.phone} />
                            <Text head='Date of Birth' body={String(employee?.date_of_birth)} />
                        </div>
                    </div>

                    <div className='space-y-1'>
                        <h2 className='font-semibold px-2'>Employment Details</h2>
                        <div className='bg-secondary/40 rounded-xl grid grid-cols-2 gap-2 p-2'>
                            <Text head='Department' body={employee?.job_title?.department?.dept_name} />
                            <Text head='Job Title' body={employee?.job_title?.job_title} />
                            <Text head='Status' body={employee?.emp_status?.emp_status} />
                            <Text head='Joining Date' body={String(employee?.joining_date)} />
                        </div>
                    </div>

                    <div className='space-y-1'>
                        <h2 className='font-semibold px-2'>Salary Details</h2>
                        <div className='bg-secondary/40 rounded-xl grid grid-cols-2 gap-2 p-2'>
                            <Text head='CTC Amount' body={CURRENCY + Number(empSalary?.base_salary?.base_salary)} />
                            <Text head='EPF Amount' body={CURRENCY + Number(empSalary?.epf_amount)} />
                            <Text head='Insurance Amount' body={CURRENCY + Number(empSalary?.insurance_amount)} />
                            <Text head='In-hand Amount' body={CURRENCY + Number(empSalary?.final_salary)} />
                        </div>
                    </div>

                    <div className='flex items-center gap-4'>
                        <button onClick={handleUpdate} className='px-4 py-2 font-semibold bg-sky-200 hover:bg-sky-300 dark:bg-slate-600 dark:hover:bg-slate-500 rounded-full flex items-center justify-center hover:drop-shadow-lg transition-all transition-setting-1 cursor-pointer'>
                            Update
                        </button>
                        <button onClick={handleSalaryIncrement} className='px-4 py-2 font-semibold bg-sky-200 hover:bg-sky-300 dark:bg-slate-600 dark:hover:bg-slate-500 rounded-full flex items-center justify-center hover:drop-shadow-lg transition-all transition-setting-1 cursor-pointer'>
                            Salary Increment
                        </button>
                    </div>
                </div>
            </PopUpLayout>
        </div>
    )
}

export default EmployeeDetails