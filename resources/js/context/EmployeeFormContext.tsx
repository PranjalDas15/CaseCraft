import { BaseSalary, Department, EmploymentStatus, EmploymentType, JobTitle } from '@/types/tables'
import {
    createContext,
    useContext,
    useState,
    type ReactNode,
    type Dispatch,
    type SetStateAction
} from 'react'

interface EmployeeFormContextType {
    jobTitles: JobTitle[]
    setJobTitles: Dispatch<SetStateAction<JobTitle[]>>
    dept: Department[]
    setDept: Dispatch<SetStateAction<Department[]>>
    base_salaries: BaseSalary[]
    setBaseSalaries: Dispatch<SetStateAction<BaseSalary[]>>
    status: EmploymentStatus[]
    setStatus: Dispatch<SetStateAction<EmploymentStatus[]>>
    empType: EmploymentType[]
    setEmpType: Dispatch<SetStateAction<EmploymentType[]>>
}

interface EmployeeFormProviderProps {
    children: ReactNode
    initialJobTitles: JobTitle[]
    initialDept: Department[]
    initialBaseSalaries: BaseSalary[]
    initialStatus: EmploymentStatus[]
    initialEmpType: EmploymentType[]
}

const EmployeeFormContext = createContext<EmployeeFormContextType | undefined>(
    undefined
)

export function EmployeeFormProvider({
    children,
    initialJobTitles,
    initialDept,
    initialBaseSalaries,
    initialStatus,
    initialEmpType
}: EmployeeFormProviderProps) {
    const [jobTitles, setJobTitles] = useState<JobTitle[]>(initialJobTitles)
    const [dept, setDept] = useState<Department[]>(initialDept)
    const [base_salaries, setBaseSalaries] = useState<BaseSalary[]>(initialBaseSalaries)
    const [status, setStatus] = useState<EmploymentStatus[]>(initialStatus)
    const [empType, setEmpType] = useState<EmploymentType[]>(initialEmpType)

    return (
        <EmployeeFormContext.Provider
            value={{
                jobTitles,
                setJobTitles,
                dept,
                setDept,
                base_salaries,
                setBaseSalaries,
                status,
                setStatus,
                empType,
                setEmpType
            }}
        >
            {children}
        </EmployeeFormContext.Provider>
    )
}

export function useEmployeeForm() {
    const context = useContext(EmployeeFormContext)

    if (!context) {
        throw new Error('useEmployeeForm must be used within EmployeeFormProvider')
    }

    return context
}