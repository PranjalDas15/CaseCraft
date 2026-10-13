import React from 'react'
import Sidebar from '../components/ui/Sidebar/Sidebar'
import { useEmployee } from '@/context/EmployeeContext'
import { X } from 'lucide-react';

interface PopUpLayoutProps {
    children: React.ReactNode
}

function MainLayout({ children }: PopUpLayoutProps) {
    const { setIsOpenState } = useEmployee();
    const closePopUp = () => {
        setIsOpenState(null);
    }
    return (
        <div className="w-[400px] bg-primary backdrop-blur-md rounded-xl p-4 border border-table-bg-1 dark:border-table-bg-2">
            <div className='flex justify-end'>
                <button onClick={closePopUp} className='cursor-pointer'>
                    <X />
                </button>
            </div>
            <div>
                {children}
            </div>
        </div>
    )
}

export default MainLayout