import { router } from '@inertiajs/react';
import { Employees } from '@/types/types';
import { Pencil, Trash2, Wallet2 } from 'lucide-react';
import Button from '@/components/ui/Button';

const DetailButtons = ({ employee }: { employee: Employees }) => {
    const buttons = [
        {
            label: "Edit Details",
            icon: Pencil,
            color: 'normal',
            onClickFunc: () => router.visit(`/employees/${employee.emp_id}/update`),
        },
        {
            label: "Edit Salary",
            icon: Wallet2,
            color: 'violet',
            onClickFunc: () => router.visit(`/employees/${employee.emp_id}/update`),
        },
        {
            label: "Delete",
            icon: Trash2,
            color: 'danger',
            onClickFunc: () => {
                // Add delete confirmation and DELETE request here.
            },
        },
    ] as const;

    const bgColorClasses = {
        normal: 'border border-normal/40 bg-normal/20 hover:bg-normal text-normal hover:text-white',
        violet: 'border border-violet-500/40 bg-violet-500/20 hover:bg-violet-500 text-violet-500 hover:text-white',
        danger: 'border border-danger/40 bg-danger/20 hover:bg-danger text-danger hover:text-white',
    };

    return (
        <div className='w-full bg-secondary border border-border rounded-xl flex items-center justify-evenly gap-2 sm:gap-3 p-3 sm:p-4'>
            {buttons.map((button) => (
                <Button
                    key={button.label}
                    label={button.label}
                    onClickFunc={button.onClickFunc}
                    icon={button.icon}
                    color={bgColorClasses[button.color]}
                    width='w-1/3'
                />
            ))}
        </div>
    );
};

export default DetailButtons;