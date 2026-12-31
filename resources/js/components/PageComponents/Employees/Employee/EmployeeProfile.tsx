import { EMP_DETAILS } from '@/assets/assets'
import { Employees, Salary, SalaryIncrement } from '@/types/tables'
import { Briefcase, FileText, Info, Landmark, LayoutDashboard } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import Overview from './Overview'
import Employment from './Employment'
import Documents from './Documents'
import BankAndSalary from './BankAndSalary'
import { useEmployee } from '@/context/EmployeeContext'
import { formatDateAndTime } from '@/lib/actions/utils'

const EmployeeProfile = () => {
    const { employee, salary } = useEmployee();
    const infoRef = useRef<HTMLDivElement>(null);
    const [profileState, setProfileState] = useState<'overview' | 'employment' | 'bank_and_salary' | 'documents'>('overview');
    const [openInfoPanel, setOpenInfoPanel] = useState<boolean>(false);
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                infoRef.current &&
                !infoRef.current.contains(event.target as Node)
            ) {
                setOpenInfoPanel(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const NAV_BUTTONS = [
        { name: "Overview", value: 'overview', icon: LayoutDashboard },
        { name: "Employment", value: 'employment', icon: Briefcase },
        { name: "Bank And Salary", value: 'bank_and_salary', icon: Landmark },
        { name: "Documents", value: 'documents', icon: FileText },
    ] as const;

    const SOME_HEADING = [
        { head: "Created At", data: formatDateAndTime(employee?.created_at) },
        { head: "Updated At", data: formatDateAndTime(employee?.updated_at) },
    ]

    return (
        <div className='w-full h-full min-h-0 col-span-5 sm:col-span-3 2xl:col-span-4 rounded-xl flex flex-col gap-3'>
            <div className='relative w-full h-fit flex flex-col gap-3 border border-border p-3 rounded-xl bg-secondary'>


                <div className='relative flex items-start justify-between'>
                    <span>
                        <h1 className='text-[25px] font-bold'>{EMP_DETAILS.head}</h1>
                        <h4 className='text-text-secondary text-[13px]'>{EMP_DETAILS.head_desc}</h4>
                    </span>
                    <div ref={infoRef} >
                        <button onClick={() => setOpenInfoPanel(!openInfoPanel)} className='cursor-pointer text-text-secondary hover:text-normal'>
                            <Info size={16} />
                        </button>
                        {/* Info Card Aboslute */}
                        {openInfoPanel && <div className='absolute card top-5 right-5 flex flex-col gap-2 w-[180px] shadow-xl z-99 '>
                            {
                                SOME_HEADING.map((s, index) => (
                                    <div key={index} className=' text-[14px]'>
                                        <h4 className='font-semibold'>{s.head}</h4>
                                        <p className='text-text-secondary'>{s.data}</p>
                                    </div>
                                ))
                            }
                        </div>}
                    </div>
                </div>
                <div className='grid grid-cols-2 xl:grid-cols-4 gap-3 p-3'>
                    {NAV_BUTTONS.map((nav, index) => (
                        <button
                            type='button'
                            key={index}
                            onClick={() => setProfileState(nav.value)}
                            className={`${profileState === nav.value ? 'bg-normal text-white border-normal' : 'bg-secondary hover:bg-normal/10 active:bg-normal'}
                                text-[14px] xl:text-[16px]
                                flex items-center justify-center gap-3 border border-border  active:text-white py-2 rounded-xl font-semibold transition-all transition-setting-1 cursor-pointer`}
                        >
                            <nav.icon className='w-[20px]' />
                            <p>{nav.name}</p>
                        </button>
                    ))}
                </div>
            </div>
            <div className='h-full sm:overflow-y-auto'>
                {
                    profileState === 'overview' ? <Overview />
                        : profileState === 'employment' ? <Employment />
                            : profileState === 'bank_and_salary' ? <BankAndSalary />
                                : <Documents />
                }
            </div>


        </div>
    )
}

export default EmployeeProfile