import AddEmployee from '@/components/PageComponents/Employees/AddEmployee'
import { BaseSalary, JobTitle, Salary } from '@/types/types'

interface AddEmployeeProps {
    base_salaries: BaseSalary[]
    jobTitles: JobTitle[]
}

const Index = ({ base_salaries, jobTitles }: AddEmployeeProps) => {
    return (
        <AddEmployee base_salaries={base_salaries} jobTitles={jobTitles} />
    )
}

export default Index