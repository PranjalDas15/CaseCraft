import { Employees, Salary } from '@/types/types'
import { CURRENCY } from '../../../lib/assets'
import { useEmployee } from '@/context/EmployeeContext'

interface Props {
    employees: Employees[]
    salaries: Salary[]
}

function Table({ employees, salaries }: Props) {
    const { setIsOpenState } = useEmployee();
    const tableHead = [
        'S.No', 'Employee ID', 'Employee Name', 'Email', 'Phone', 'Job Title', 'Joining Date', 'Salary', 'Status'
    ]

    const { setEmployee } = useEmployee();
    const onClickFunc = (employee: Employees) => {
        setEmployee(employee);
        setIsOpenState('detail');
    }
    return (
        <div className='w-full h-full bg-secondary rounded-xl p-4 overflow-auto'>
            <table className='w-full'>
                <thead className='border-b dark:border-slate-200/40'>
                    <tr className=''>
                        {tableHead.map((heading, index) => (
                            <th key={index} className={`py-2`}>
                                {heading}
                            </th>
                        ))}
                    </tr>
                </thead>

                <tbody>
                    {employees.map((emp, index) => {
                        const name = emp.first_name + " " + emp.last_name;
                        const salary = salaries.find((sal) => sal.emp_id === emp.emp_id);
                        return (
                            <tr onClick={() => onClickFunc(emp)} key={index} className={`text-center cursor-pointer hover:bg-red-500/40  ${index % 2 === 0 ? 'bg-table-bg-1' : 'bg-table-bg-2'}`}>
                                <td className='py-1'>{index + 1}</td>
                                <td>{emp.emp_id}</td>
                                <td>{name}</td>
                                <td>{emp.email}</td>
                                <td>{emp.phone}</td>
                                <td>{emp.job_title.job_title}</td>
                                <td>{String(emp.joining_date)}</td>
                                <td>{CURRENCY} {salary?.final_salary}</td>
                                <td>{emp.emp_status.emp_status}</td>
                            </tr>
                        )
                    })}
                </tbody>
            </table>
        </div>
    )
}

export default Table