import React from 'react'
import { router } from '@inertiajs/react';
import { Employees } from '@/types/types';
import { Pencil, Trash2, Wallet } from 'lucide-react';
import Button from '@/components/ui/Button';

const DetailButtons = ({ employee }: { employee: Employees }) => {
    const buttons = [
        {
            label: "Edit Details",
            icon: Pencil,
            onCLickFunc: () => router.visit(`/employees/${employee.emp_id}/update`),
        },
        {
            label: "Edit Salary",
            icon: Wallet,
            onCLickFunc: () => router.visit(`/employees/${employee.emp_id}/update`),
        },
        {
            label: "Delete",
            icon: Trash2,
            onCLickFunc: () => router.visit(`/employees/${employee.emp_id}/update`),
        },
    ]
    return (
        <div className='w-[500px] h-fit bg-secondary rounded-xl flex items-center justify-evenly gap-4 p-4'>
            {
                buttons.map((button, index) => (
                    <Button key='index' label={button.label} onClickFunc={button.onCLickFunc} icon={button.icon} />
                ))
            }
        </div>
    )
}

export default DetailButtons