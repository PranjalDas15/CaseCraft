import FormHeading from '@/components/ui/FormComponents/FormHeading'
import { formatDate, formatedValue, getFullName } from '@/lib/actions/utils'
import { Employees, Salary } from '@/types/tables'
import { BriefcaseBusiness, User, Users } from 'lucide-react'
import DisplayData from './DisplayData'
import { useEmployee } from '@/context/EmployeeContext'

const Employment = () => {
    const { employee } = useEmployee();

    const EMP_INFO = [
        { head: "Employee Id", data: employee?.emp_id ?? "" },
        { head: "Employee Status", data: employee?.employment?.emp_status?.emp_status ?? "" },
        { head: "Department", data: employee?.employment?.job_title?.department?.dept_name ?? "" },
        { head: "Job Title", data: employee?.employment?.job_title?.job_title ?? "" },
        { head: "Reporting To", data: getFullName(employee?.employment?.manager?.first_name, employee?.employment?.manager?.last_name) ?? "" },
        { head: "Employment Type", data: formatedValue(employee?.employment?.emp_type?.emp_type ?? "") },
        { head: "Work Location", data: formatedValue(employee?.employment?.work_location) },
    ]

    const JOB_INFO = [
        { head: "Job Title Id", data: employee?.employment?.job_title_id ?? "" },
        { head: "Job Title", data: employee?.employment?.job_title?.job_title ?? "" },
        { head: "Job Description", data: employee?.employment?.job_title?.job_desc ?? "" },
        { head: "Employment Start Date", data: formatDate(employee?.employment?.emp_start_date) },
        { head: "Employment End Date", data: formatDate(employee?.employment?.emp_end_date) },
    ]
    const SERVICE_INFO = [
        { head: "Probation End Date", data: formatDate(employee?.employment?.probation_start_date ?? "") },
        { head: "Probation End Date", data: formatDate(employee?.employment?.probation_end_date ?? "") },
        { head: "Notice Start Date", data: formatDate(employee?.employment?.notice_start_date) },
        { head: "Notice End Date", data: formatDate(employee?.employment?.notice_end_date) },
        { head: "Leave Start Date", data: formatDate(employee?.employment?.leave_start_date) ?? "" },
        { head: "Leave End Date", data: formatDate(employee?.employment?.leave_end_date) ?? "" }

    ]
    return (
        <div className='w-full h-full col-span-4 grid grid-cols-1 xl:grid-cols-2 gap-3 grid-rows-[auto_1fr]'>
            <div className='card xl:col-span-2 h-fit'>
                <FormHeading head='Employment Information' icon={BriefcaseBusiness} />
                <DisplayData display={EMP_INFO} grid='xl:grid-cols-2 gap-x-9' padding='py-3' />
            </div>
            <div className='card col-span-1 flex flex-col h-full'>
                <FormHeading head='Job Details' icon={User} />
                <DisplayData display={JOB_INFO} padding='py-3' />
            </div>
            <div className='card col-span-1 flex flex-col h-full'>
                <FormHeading head='Service Details' icon={Users} />
                <DisplayData display={SERVICE_INFO} padding='py-3' />
            </div>
        </div>
    )
}

export default Employment