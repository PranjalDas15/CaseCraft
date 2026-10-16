
import { BaseSalary, Employees, JobTitle, Salary } from '@/types/types'
import Table from '@/components/Employees/Table'
import Header from '@/components/DashboardContents/Header'
import UtilityBar from '@/components/Employees/UtilityBar'
import { EmployeeProvider, useEmployee } from '@/context/EmployeeContext'
import AddEmployee from '@/components/Employees/AddEmployee'
import UpdateForm from '@/components/Employees/UpdateForm'
import EmployeeDetails from '@/components/Employees/EmployeeDetails'
import { useEffect, useState } from 'react'

function EmployeeContent({
    employees
}: {
    employees: Employees[]
}) {
    const { isOpenState } = useEmployee();
    const [popupToRender, setPopupToRender] = useState(isOpenState);

    useEffect(() => {
        if (isOpenState !== null) {
            setPopupToRender(isOpenState);
        }
    }, [isOpenState]);


    return (
        <div className="relative flex flex-col gap-4 h-full w-full">
            <Header />
            <UtilityBar />
            <Table employees={employees} />

            <div
                className={`absolute top-0 left-0 flex items-center justify-end w-full h-full
                    transition-all duration-300 ease-in-out
                    ${isOpenState !== null
                        ? 'opacity-100 backdrop-blur-[5px]'
                        : 'opacity-0 backdrop-blur-none pointer-events-none'
                    }`}
                onTransitionEnd={(e) => {
                    if (
                        e.target === e.currentTarget &&
                        isOpenState === null
                    ) {
                        setPopupToRender(null);
                    }
                }}
            >
                <div
                    className={`transition-transform duration-300 ease-in-out
                        ${isOpenState !== null
                            ? '-translate-x-5'
                            : 'translate-x-10'
                        }`}
                >
                    {popupToRender === 'detail' && <EmployeeDetails />}
                    {popupToRender === 'add employee' && <AddEmployee />}
                    {popupToRender === 'edit employee' && <UpdateForm />}
                </div>
            </div>
        </div>
    );
}

function Index({
    employees,
    salaries,
    jobTitles,
    base_salaries
}: {
    employees: Employees[]
    salaries: Salary[]
    jobTitles: JobTitle[]
    base_salaries: BaseSalary[]
}) {
    return (
        <EmployeeProvider salaries={salaries} jobTitles={jobTitles} base_salaries={base_salaries}>
            <EmployeeContent
                employees={employees}
            />
        </EmployeeProvider>
    )
}

export default Index
