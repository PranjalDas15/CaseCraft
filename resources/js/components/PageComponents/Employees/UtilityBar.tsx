import { useEffect } from 'react';
import { UserPlus } from 'lucide-react';
import { router } from '@inertiajs/react';
import Button from '@/components/ui/Button';
import SearchBox from '@/components/ui/SearchBox';

interface Props {
    searchTerm: string;
    onSearchChange: (value: string) => void;
}

const UtilityBar = ({ searchTerm, onSearchChange }: Props) => {

    useEffect(() => {
        const timeout = setTimeout(() => {
            router.get(
                '/employees',
                {
                    search: searchTerm || undefined,
                    page: 1,
                },
                {
                    preserveState: true,
                    preserveScroll: true,
                    replace: true,
                }
            );
        }, 400);

        return () => clearTimeout(timeout);
    }, [searchTerm]);

    return (
        <div className="relaltive h-[10%] flex justify-between p-4 bg-secondary border border-border rounded-xl">
            <SearchBox searchTerm={searchTerm} placeholder="Search employees..." onSearchChange={onSearchChange} />
            <Button label='Add Employee' icon={UserPlus} color='text-white' onClickFunc={() => router.visit('/employees/add_employee')} />
        </div>
    );
}

export default UtilityBar;