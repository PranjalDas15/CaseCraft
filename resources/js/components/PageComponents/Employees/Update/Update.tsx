
import {
    Employees,
    Salary,
} from '@/types/tables'

import UpdateEmployee from './UpdateEmployee'
import UpdateSalary from './UpdateSalary'
import { EmployeeProvider, useEmployee } from '@/context/EmployeeContext'
import { usePage } from '@inertiajs/react'
interface UpdateProps {
    employee: Employees
    salary: Salary
}

const Update = ({ employee, salary }: UpdateProps) => {
    return (
        <EmployeeProvider
            initialEmployee={employee}
            initialSalary={salary}
        >
            <UpdateForms />
        </EmployeeProvider>
    )
}

const UpdateForms = () => {
    const { updateType } = usePage<{
        updateType: 'employee' | 'salary';
    }>().props;

    return (
        <div className='w-full h-full flex flex-col overflow-y-auto  custom-scrollbar'>
            {updateType === 'employee' && <UpdateEmployee />}
            {updateType === 'salary' && <UpdateSalary />}
        </div>
    )
}

export default Update
