import React from 'react'
import { X } from 'lucide-react';

interface PopUpLayoutProps {
    children: React.ReactNode
    closePopUp: () => void
}

function PopUpLayout({ children, closePopUp }: PopUpLayoutProps) {
    return (
        <div className="bg-primary/80 rounded-xl p-4 border border-table-bg-1 dark:border-table-bg-2 dark:backdrop-blur-2xl ">
            <div className='flex justify-end'>
                <button onClick={closePopUp} className='cursor-pointer hover:text-red-500 transition-all transition-setting-1'>
                    <X />
                </button>
            </div>
            <div>
                {children}
            </div>
        </div>
    )
}

export default PopUpLayout