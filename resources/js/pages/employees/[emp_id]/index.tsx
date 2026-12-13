import BriefCard from '@/components/PageComponents/Employees/Employee/BriefCard'
import Employee from '@/components/PageComponents/Employees/Employee/Employee'
import EmployeeProfile from '@/components/PageComponents/Employees/Employee/EmployeeProfile'
import { Employees, Salary, SalaryIncrement } from '@/types/tables'

interface EmployeeProps {
    employee: Employees,
    salary: Salary
}
const Index = ({ employee, salary }: EmployeeProps) => {

    return (
        <Employee employee={employee} salary={salary} />
    )
}

export default Index