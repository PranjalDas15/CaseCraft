import { useState } from 'react';
import { Employees } from '@/types/types';
import Table from '@/components/PageComponents/Employees/Table';
import UtilityBar from '@/components/PageComponents/Employees/UtilityBar';

interface Props {
    employees: {
        data: Employees[];
        links: {
            url: string | null;
            label: string;
            active: boolean;
        }[];
        from: number | null;
    };
    filters: {
        search: string | null;
        sort: string;
        direction: 'asc' | 'desc';
    };
}

function Index({ employees, filters }: Props) {
    const [searchTerm, setSearchTerm] = useState(filters.search ?? '');

    return (
        <div className="relative flex flex-col gap-3 h-full w-full">
            <UtilityBar
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
            />

            <Table
                employees={employees.data}
                links={employees.links}
                from={employees.from}
                search={filters.search ?? ''}
                sort={filters.sort as any}
                direction={filters.direction}
            />
        </div>
    );
}

export default Index;