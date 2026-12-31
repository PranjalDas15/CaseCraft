import Employee from '@/components/PageComponents/Employees/Employee/Employee'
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