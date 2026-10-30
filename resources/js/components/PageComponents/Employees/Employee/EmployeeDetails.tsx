import { Employees } from '@/types/types'
import { Calendar, Dot, Mail, Phone, User } from 'lucide-react'
import React from 'react'

const EmployeeDetails = ({ employee }: { employee: Employees }) => {
    const personalDetails = [
        {
            icon: Mail,
            body: employee?.email
        },
        {
            icon: Phone,
            body: employee?.phone
        },
        {
            icon: Calendar,
            body: String(employee?.date_of_birth)
        },
    ]
    const empDetails = [
        {
            head: "Job Title",
            body: employee?.job_title?.job_title
        },
        {
            head: "Department",
            body: employee?.job_title?.department?.dept_name
        },
        {
            head: "Joining Date",
            body: String(employee?.joining_date)
        },
    ]
    return (
        <div className='relative w-[500px] h-fit bg-secondary rounded-xl flex flex-col items-center gap-4 p-4'>
            <div className='absolute top-3 left-3 flex items-center text-[10px] border border-primary rounded-full bg-primary/30 px-1'>
                <Dot
                    className={`
                        absolute top-1/2 -translate-y-1/2 left-0 scale-200
                        ${employee.emp_status?.emp_status === 'Active'
                            ? 'text-green-500'
                            : 'text-red-500'}
                    `}
                />
                <p className='pl-4 pr-1 text-text-secondary'>{employee.emp_status?.emp_status}</p>
            </div>
            <div className='w-[150px] h-[180px] place-content-center place-items-center rounded-xl bg-primary'>
                <User size={140} />
            </div>
            <div className='text-center p-2'>
                <h1 className='text-[40px] font-semibold'>{employee.first_name + " " + employee.last_name}</h1>
                <p className='text-[18px] text-text-secondary'>{employee?.emp_id}</p>
            </div>

            {/* Personal Details */}
            <div className='w-full flex flex-wrap items-center justify-evenly gap-5 text-[12px] p-5 rounded-xl border border-primary bg-primary/30'>
                {
                    personalDetails.map((detail, index) => (
                        <div key={index} className='flex grow basis-[200px] items-center justify-center gap-2'>
                            <detail.icon size={15} className='text-text-highlight' />
                            <p className='text-[14px]'>{detail.body}</p>
                        </div>
                    ))
                }
            </div>

            {/* Employee Details */}
            <div className='w-full space-y-4 p-4 rounded-xl border border-primary bg-primary/30'>
                {empDetails.map((detail, index) => (
                    <div key={index} className='text-center'>
                        <p className='text-[20px]'>{detail?.body}</p>
                        <p className='text-[12px] font-semibold text-text-highlight'>{detail?.head}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default EmployeeDetails