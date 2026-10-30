import { useState } from 'react';
import { Employees } from '@/types/types';
import Table from '@/components/PageComponents/Employees/Table';
import UtilityBar from '@/components/PageComponents/Employees/UtilityBar';

function Index({ employees }: { employees: Employees[] }) {
    const [searchTerm, setSearchTerm] = useState('');

    return (
        <div className="relative flex flex-col gap-3 h-full w-full">
            <UtilityBar
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
            />

            <Table
                employees={employees}
                searchTerm={searchTerm}
            />
        </div>
    );
}

export default Index;