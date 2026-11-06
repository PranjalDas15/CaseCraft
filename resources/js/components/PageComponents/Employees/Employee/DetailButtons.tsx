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
        }
    ] as const;

    const bgColorClasses = {
        normal: 'border border-normal/40 bg-normal/20 hover:bg-normal text-normal hover:text-white',
        violet: 'border border-violet-500/40 bg-violet-500/20 hover:bg-violet-500 text-violet-500 hover:text-white'
    };

    return (
        <div className='w-full h-[15%] bg-secondary border border-border rounded-xl flex items-center justify-evenly gap-2 sm:gap-3 p-3 sm:p-4'>
            {buttons.map((button) => (
                <Button
                    key={button.label}
                    label={button.label}
                    onClickFunc={button.onClickFunc}
                    icon={button.icon}
                    color={bgColorClasses[button.color]}
                    width='w-full'
                />
            ))}
        </div>
    );
};

export default DetailButtons;