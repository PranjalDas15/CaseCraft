import DetailButtons from '@/components/PageComponents/Employees/Employee/DetailButtons'
import EmployeeDetails from '@/components/PageComponents/Employees/Employee/EmployeeDetails'
import SalaryDetails from '@/components/PageComponents/Employees/Employee/SalaryDetails'
import { Employees, Salary } from '@/types/types'

interface EmployeeProps {
    employee: Employees,
    salary: Salary
}
const Index = ({ employee, salary }: EmployeeProps) => {
    return (
        <div className='flex flex-col xl:flex-row gap-3 h-full overflow-y-auto'>
            <EmployeeDetails employee={employee} />
            <div className='space-y-3 w-full xl:w-1/2'>
                <SalaryDetails salary={salary} />
                <DetailButtons employee={employee} />
            </div>
        </div>
    )
}

export default Index