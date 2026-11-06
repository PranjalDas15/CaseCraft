import DetailButtons from '@/components/PageComponents/Employees/Employee/DetailButtons'
import EmployeeDetails from '@/components/PageComponents/Employees/Employee/EmployeeDetails'
import SalaryDetails from '@/components/PageComponents/Employees/Employee/SalaryDetails'
import UpdateStatus from '@/components/PageComponents/Employees/Employee/UpdateStatus'
import { Employees, EmploymentStatus, Salary } from '@/types/types'

interface EmployeeProps {
    employee: Employees,
    salary: Salary,
    emp_status: EmploymentStatus[]
}
const Index = ({ employee, salary, emp_status }: EmployeeProps) => {
    return (
        <div className='flex flex-col xl:flex-row gap-3 h-full overflow-y-auto'>
            <EmployeeDetails employee={employee} />
            <div className='flex flex-col gap-3 w-full xl:w-[50%] h-[70%]'>
                <SalaryDetails salary={salary} />
                <DetailButtons employee={employee} />
                <UpdateStatus emp_status={emp_status} employee={employee} />
            </div>
        </div>
    )
}

export default Index