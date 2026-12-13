
import { Employees, Salary, SalaryIncrement } from '@/types/tables'
import {
    createContext,
    useContext,
    useState,
    type ReactNode,
    type Dispatch,
    type SetStateAction
} from 'react'

interface EmployeeContextType {
    employee: Employees
    setEmployee: Dispatch<SetStateAction<Employees>>

    salary: Salary
    setSalary: Dispatch<SetStateAction<Salary>>
}

interface EmployeeProviderProps {
    children: ReactNode
    initialEmployee: Employees
    initialSalary: Salary
}

const EmployeeContext = createContext<EmployeeContextType | undefined>(
    undefined
)

export function EmployeeProvider({
    children,
    initialEmployee,
    initialSalary
}: EmployeeProviderProps) {
    const [employee, setEmployee] = useState<Employees>(initialEmployee);
    const [salary, setSalary] = useState<Salary>(initialSalary);

    return (
        <EmployeeContext.Provider
            value={{
                employee,
                setEmployee,
                salary,
                setSalary,
            }}
        >
            {children}
        </EmployeeContext.Provider>
    )
}

export function useEmployee() {
    const context = useContext(EmployeeContext)

    if (!context) {
        throw new Error('useEmployee must be used within EmployeeProvider')
    }

    return context
}