
import AddEmployee from '@/components/PageComponents/Employees/AddEmployee/AddEmployee'
import { BaseSalary, Department, EmploymentStatus, EmploymentType, JobTitle, Salary } from '@/types/tables'

interface AddEmployeeProps {
    base_salaries: BaseSalary[]
    jobTitles: JobTitle[]
    dept: Department[]
    status: EmploymentStatus[]
    empType: EmploymentType[]
}

const Index = ({ base_salaries, jobTitles, dept, status, empType }: AddEmployeeProps) => {
    return (
        <AddEmployee base_salaries={base_salaries} jobTitles={jobTitles} dept={dept} status={status} empType={empType} />
    )
}

export default Index