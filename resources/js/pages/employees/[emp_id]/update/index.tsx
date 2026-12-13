import Update from '@/components/PageComponents/Employees/Update/Update'
import { Employees, Salary } from '@/types/tables'

interface UpdateProps {
    employee: Employees
    salary: Salary
}

function Index({ employee, salary }: UpdateProps) {
    return (
        <Update
            employee={employee}
            salary={salary} />
    )
}

export default Index