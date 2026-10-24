
import { BaseSalary, Employees, JobTitle, Salary } from '@/types/types';
import Table from '@/components/Employees/Table';
import Header from '@/components/DashboardContents/Header';
import UtilityBar from '@/components/Employees/UtilityBar';
import { EmployeeProvider, useEmployee } from '@/context/EmployeeContext';
import AddEmployee from '@/components/Employees/AddEmployee';
import UpdateForm from '@/components/Employees/UpdateForm';
import EmployeeDetails from '@/components/Employees/EmployeeDetails';
import { useEffect, useState } from 'react';
import SalaryIncrementForm from '@/components/Employees/SalaryIncrementForm';

function EmployeeContent({
    employees,
}: {
    employees: Employees[];
}) {
    const { isOpenState, buttonState, setButtonState, setIsOpenState } = useEmployee();

    const [popupToRender, setPopupToRender] = useState(isOpenState);
    const [secondPopupToRender, setSecondPopupToRender] =
        useState(buttonState);

    useEffect(() => {
        if (isOpenState !== null) {
            setPopupToRender(isOpenState);
        }
    }, [isOpenState]);

    useEffect(() => {
        if (buttonState !== null) {
            setSecondPopupToRender(buttonState);
        }
    }, [buttonState]);

    const isMainPopupOpen =
        isOpenState === 'detail' || isOpenState === 'add employee';
    const isSecondaryOpen = buttonState !== null;
    const isAnyPopupOpen = isOpenState !== null || buttonState !== null;

    const closePopUp = () => {
        setButtonState(null)
        setIsOpenState(null)
    }

    return (
        <div className="relative flex flex-col gap-4 h-full w-full">
            <Header />
            <UtilityBar />
            <Table employees={employees} />

            <div
                className={`absolute top-0 left-0 w-full h-full z-20 flex items-center justify-end gap-4
                    ${isAnyPopupOpen
                        ? 'opacity-100'
                        : 'opacity-0 pointer-events-none'
                    }`}
            >
                <div onClick={closePopUp} className={`absolute top-0 left-0 w-full h-full transition-all transition-setting-1
                    ${isAnyPopupOpen
                        ? 'opacity-100 backdrop-blur-[5px]'
                        : 'opacity-0 backdrop-blur-none pointer-events-none'
                    }`} />
                <div
                    className={`min-w-0 transition-all transition-setting-1
                        ${isSecondaryOpen
                            ? 'translate-x-0 opacity-100'
                            : 'translate-x-10 opacity-0 pointer-events-none'
                        }`}
                    onTransitionEnd={(e) => {
                        if (
                            e.target === e.currentTarget &&
                            buttonState === null
                        ) {
                            setSecondPopupToRender(null);
                        }
                    }}
                >
                    {secondPopupToRender === 'update' && <UpdateForm />}

                    {secondPopupToRender === 'increment' && (
                        <SalaryIncrementForm />
                    )}
                </div>

                <div
                    className={`min-w-0 transition-all transition-setting-1
                        ${isMainPopupOpen
                            ? 'translate-x-0 opacity-100'
                            : 'translate-x-10 opacity-0 pointer-events-none'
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
                    {popupToRender === 'detail' && <EmployeeDetails />}

                    {popupToRender === 'add employee' && <AddEmployee />}
                </div>
            </div>
        </div>
    );
}

function Index({
    employees,
    salaries,
    jobTitles,
    base_salaries,
}: {
    employees: Employees[];
    salaries: Salary[];
    jobTitles: JobTitle[];
    base_salaries: BaseSalary[];
}) {
    return (
        <EmployeeProvider
            salaries={salaries}
            jobTitles={jobTitles}
            base_salaries={base_salaries}
        >
            <EmployeeContent employees={employees} />
        </EmployeeProvider>
    );
}

export default Index;
