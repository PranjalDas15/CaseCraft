import React from 'react'
import BriefCard from './BriefCard'
import EmployeeProfile from './EmployeeProfile'
import { Employees, SalaryIncrement, Salary } from '@/types/tables'
import { EmployeeProvider } from '@/context/EmployeeContext'

const EmployeeComponent = () => {
    return (
        <div className='h-full w-full flex flex-col sm:flex-row gap-3 overflow-y-auto sm:overflow-hidden sm:items-start'>
            <BriefCard />
            <EmployeeProfile />
        </div>
    )
}

const Employee = ({ employee, salary }: { employee: Employees, salary: Salary }) => {
    return (
        <EmployeeProvider initialEmployee={employee} initialSalary={salary}>
            <EmployeeComponent />
        </EmployeeProvider>
    )
}

export default Employee