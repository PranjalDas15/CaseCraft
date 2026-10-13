
import { Employees, Salary } from '@/types/types'
import {
    createContext,
    useContext,
    useState,
    type ReactNode,
    type Dispatch,
    type SetStateAction
} from 'react'

interface EmployeeContextType {
    employee: Employees | null
    setEmployee: Dispatch<SetStateAction<Employees | null>>
    salaries: Salary[]
    isOpenState: 'detail' | 'add employee' | 'edit employee' | null
    setIsOpenState: Dispatch<SetStateAction<'detail' | 'add employee' | 'edit employee' | null>>
}

const EmployeeContext = createContext<EmployeeContextType | undefined>(
    undefined
)

export function EmployeeProvider({
    children,
    salaries
}: {
    children: ReactNode
    salaries: Salary[]
}) {
    const [employee, setEmployee] = useState<Employees | null>(null);
    const [isOpenState, setIsOpenState] = useState<'detail' | 'add employee' | 'edit employee' | null>(null);

    return (
        <EmployeeContext.Provider
            value={{ employee, setEmployee, salaries, isOpenState, setIsOpenState }}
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