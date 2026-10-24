
import { BaseSalary, Employees, JobTitle, Salary } from '@/types/types'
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
    jobTitles: JobTitle[]
    isOpenState: 'detail' | 'add employee' | null
    setIsOpenState: Dispatch<SetStateAction<'detail' | 'add employee' | null>>
    buttonState: 'update' | 'increment' | null
    setButtonState: Dispatch<SetStateAction<'update' | 'increment' | null>>
    isOpen: boolean
    setIsOpen: Dispatch<SetStateAction<boolean>>
    base_salaries: BaseSalary[]
}

const EmployeeContext = createContext<EmployeeContextType | undefined>(
    undefined
)

export function EmployeeProvider({
    children,
    salaries,
    jobTitles,
    base_salaries
}: {
    children: ReactNode
    salaries: Salary[]
    jobTitles: JobTitle[]
    base_salaries: BaseSalary[]
}) {
    const [employee, setEmployee] = useState<Employees | null>(null);
    const [isOpenState, setIsOpenState] = useState<'detail' | 'add employee' | null>(null);
    const [buttonState, setButtonState] = useState<'update' | 'increment' | null>(null);
    const [isOpen, setIsOpen] = useState<boolean>(false);

    return (
        <EmployeeContext.Provider
            value={{ employee, setEmployee, salaries, jobTitles, isOpenState, setIsOpenState, buttonState, setButtonState, isOpen, setIsOpen, base_salaries }}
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