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
        <div className='relative w-full xl:w-1/2 h-[70%] bg-secondary border border-border rounded-xl flex flex-col items-center gap-4 p-2 sm:p-4'>
            <div className={`absolute top-3 left-3 flex items-center border border-border rounded-full px-1 ${employee.emp_status?.emp_status === 'Active' ? 'bg-success/10' : 'bg-danger/10'}`}>
                <Dot
                    className={`
                        scale-300
                        ${employee.emp_status?.emp_status === 'Active'
                            ? 'text-success'
                            : employee.emp_status?.emp_status === 'On Leave'
                                ? 'text-warn'
                                : 'text-danger'}
                    `}
                />
                <p className='px-2 text-text-secondary text-[14px]'>{employee.emp_status?.emp_status}</p>
            </div>
            <div className='w-[150px] h-[180px] border border-border place-content-center place-items-center rounded-xl bg-primary'>
                <User size={140} />
            </div>
            <div className='text-center p-2'>
                <h1 className='text-[40px] text-wrap font-semibold'>{employee.first_name + " " + employee.last_name}</h1>
                <p className='text-[18px] text-wrap text-text-secondary'>{employee?.emp_id}</p>
            </div>

            {/* Personal Details */}
            <div className='w-full flex flex-wrap items-center justify-evenly gap-5 text-[12px] p-5 rounded-xl border border-border/70 bg-primary/30'>
                {
                    personalDetails.map((detail, index) => (
                        <div key={index} className='flex grow basis-[200px] text-wrap items-center justify-center gap-2'>
                            <div className='flex items-center justify-center p-3 bg-normal/20 rounded-full'>
                                <detail.icon size={20} className='text-text-highlight' />
                            </div>
                            <p className='text-[15px] sm:text-[16px]'>{detail.body}</p>
                        </div>
                    ))
                }
            </div>

            {/* Employee Details */}
            <div className='w-full flex flex-wrap items-center justify-evenly gap-5 p-4 rounded-xl border border-border/70 bg-primary/30'>
                {empDetails.map((detail, index) => (
                    <div key={index} className='grow basis-[200px] text-center'>
                        <p className='text-[16px] sm:text-[20px]'>{detail?.body}</p>
                        <p className='text-[12px] sm:text-[14px] font-semibold text-text-highlight'>{detail?.head}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default EmployeeDetails