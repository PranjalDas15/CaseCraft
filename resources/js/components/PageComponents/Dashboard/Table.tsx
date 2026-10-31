import { Employees } from '@/types/types'
import React from 'react'

const Table = ({ employees }: { employees: Employees[] }) => {
    return (
        <div className='row-span-4 col-span-2 bg-secondary'>
            {employees.map((emp) => (
                <div key={emp.emp_id}>
                    <p>{emp.email}</p>
                </div>
            ))}
        </div>
    )
}

export default Table