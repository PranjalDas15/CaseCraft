import BlankData from '@/components/ui/BlankData';
import Button from '@/components/ui/Button';
import { formatDate } from '@/lib/actions/utils';
import { Employees } from '@/types/tables'
import { Briefcase, BriefcaseBusiness, Building, Copy, IdCard, Pen, ReceiptIndianRupee } from 'lucide-react';
import StatusCrumb from './StatusCrumb';
import { toast } from 'react-toastify';
import { router } from '@inertiajs/react';
import ProfilePicture from './ProfilePicture';
import { useEmployee } from '@/context/EmployeeContext';

const BriefCard = () => {

    const { employee } = useEmployee();
    const FULL_NAME = (employee?.first_name + " " + employee?.last_name);

    const BRIEFS = [
        { icon: Briefcase, label: "Joined", value: formatDate(employee?.employment?.emp_start_date), color: 'normal' },
        { icon: BriefcaseBusiness, label: "Department", value: employee?.employment?.job_title?.department?.dept_name, color: 'normal' },
        { icon: Building, label: "Work Location", value: employee?.employment?.work_location, color: 'normal' },
    ]

    const onUpdateEmployee = () => {
        router.visit(`/employees/${employee.emp_id}/update?type=employee`)
    }

    const onUpdateSalary = () => {
        router.visit(`/employees/${employee.emp_id}/update?type=salary`)
    }

    const BUTTONS = [
        { icon: Pen, label: "Update Employee Details", color: 'normal', onclick: onUpdateEmployee },
        { icon: ReceiptIndianRupee, label: "Update Salary", color: 'normal', onclick: onUpdateSalary },
    ]

    return (
        <div className='w-full sm:w-[420px] h-full card flex flex-col items-center justify-between gap-3 py-6 px-4 col-span-5 sm:col-span-2 2xl:col-span-1'>

            {/* Profile Image */}
            <div className='flex flex-col gap-4'>
                <ProfilePicture img_url={employee?.emp_image_url} />

                <div className='w-full flex flex-col items-center gap-2 text-center py-3'>
                    <h1 className='text-[25px] font-bold'>{FULL_NAME}</h1>
                    <span className='bg-primary px-2 py-1 rounded-full flex items-center gap-2'>
                        <IdCard size={14} className='text-normal' />
                        <p className='text-text-secondary text-[14px]'>{employee?.emp_id}</p>
                        <Copy size={14} className='text-normal cursor-pointer' onClick={() => {
                            navigator.clipboard.writeText(employee.emp_id);
                            toast.success('Employee ID copied!');
                        }} />
                    </span>
                    <p className='text-[15px] font-semibold'>{employee?.employment?.job_title?.job_title}</p>
                    {employee?.employment?.emp_status?.emp_status
                        ? <StatusCrumb status={employee.employment.emp_status.emp_status} dot />
                        : <BlankData />}
                </div>
                {/* Briefs */}
                <div className='w-full flex items-center justify-center text-center py-3 border-y border-border'>
                    <div className='w-fit flex flex-col items-center justify-center gap-2'>
                        {BRIEFS.map((b, index) => (
                            <div key={index} className='w-full flex items-center text-start gap-6'>
                                <b.icon size={20} className='min-w-[30px]' />
                                <div className='flex flex-col items-start'>
                                    <p className='text-[12px] font-semibold text-text-secondary'>{b.label}</p>
                                    <p className='text-[14px]'>{b.value ? b.value : <BlankData />}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            {/* Buttons */}
            <div className='w-full h-fit flex sm:flex-col gap-3'>
                {BUTTONS.map((b, index) => (
                    <div key={index}>
                        <Button onClickFunc={b.onclick} label={b.label} icon={b.icon} width='w-full' color={`${b.color} bg-transparent hover:text-white border-normal/50`} />
                    </div>
                ))}
            </div>
        </div>
    )
}

export default BriefCard