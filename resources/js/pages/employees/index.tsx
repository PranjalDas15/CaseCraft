import { Employees, Salary } from '@/types/types'
import { useState } from 'react'
import Table from '@/components/Employees/Table'
import Header from '@/components/DashboardContents/Header'
import UtilityBar from '@/components/Employees/UtilityBar'
import PopUp from '@/components/Employees/PopUp'
import { EmployeeProvider } from '@/context/EmployeeContext'
import AddEmployee from '@/components/Employees/AddEmployee'

function Index({ employees, salaries }: { employees: Employees[], salaries: Salary[] }) {
    const [isOpenState, setIsOpenState] = useState<'detail' | 'add employee' | 'edit employee' | null>(null);
    return (
        <EmployeeProvider salaries={salaries}>
            <div className="relative flex flex-col gap-4 h-full w-full">
                <Header />
                <UtilityBar setIsOpenState={setIsOpenState} />
                <Table employees={employees} salaries={salaries} />
                <div className={`absolute top-0 left-0 flex items-center justify-end w-full h-full transition-all transition-setting-1 drop-shadow-2xl ${isOpenState !== null ? 'opacity-100 -translate-x-2' : 'opacity-0 translate-x-10 pointer-events-none'}`}>
                    {
                        isOpenState === 'detail' && <PopUp />
                    }
                    {
                        isOpenState === 'add employee' && <AddEmployee />
                    }
                </div>
            </div>
        </EmployeeProvider>
    )
}

export default Index