import { useState } from 'react';
import { Employees } from '@/types/types';
import { router } from '@inertiajs/react';
import UtilityBar from '@/components/PageComponents/Employees/UtilityBar';
import Table from '@/components/ui/Table';

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

type SortKey =
    | 'emp_id'
    | 'first_name'
    | 'department'
    | 'job_title'
    | 'joining_date'
    | 'status';

interface Props {
    employees: {
        data: Employees[];
        links: PaginationLink[];
        from: number | null;
    };
    filters: {
        search: string | null;
        sort: string;
        direction: 'asc' | 'desc';
    };
}

const Index = ({ employees, filters }: Props) => {
    const [searchTerm, setSearchTerm] = useState(filters.search ?? '');

    const sort = filters.sort as SortKey;
    const direction = filters.direction;

    const tableHead: {
        label: string;
        key: SortKey | null;
    }[] = [
            { label: 'S.No', key: null },
            { label: 'Employee ID', key: 'emp_id' },
            { label: 'Employee Name', key: 'first_name' },
            { label: 'Department', key: 'department' },
            { label: 'Job Title', key: 'job_title' },
            { label: 'Joining Date', key: 'joining_date' },
            { label: 'Status', key: 'status' },
        ];

    const onClickFunc = (emp_id: string) => {
        router.visit(`/employees/${emp_id}`);
    };

    const handleSort = (key: SortKey) => {
        const nextDirection =
            sort === key && direction === 'asc' ? 'desc' : 'asc';

        router.get(
            '/employees',
            {
                search: searchTerm || undefined,
                sort: key,
                direction: nextDirection,
                page: 1,
            },
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            }
        );
    };

    return (
        <div className="relative flex flex-col gap-3 h-full w-full overflow-hidden">
            <UtilityBar
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
            />

            <Table<Employees, SortKey>
                employees={employees.data}
                links={employees.links}
                from={employees.from}
                search={filters.search ?? ''}
                sort={sort}
                direction={direction}
                tableHead={tableHead}
                handleSort={handleSort}
                onClickFunc={onClickFunc}
                rowKey={(emp) => emp.emp_id}
                emptyMessage="No employees found."
                renderRow={(emp, index) => (
                    <>
                        <td className="py-2">
                            {(employees.from ?? 1) + index}
                        </td>

                        <td>{emp.emp_id}</td>

                        <td>
                            {emp.first_name} {emp.last_name}
                        </td>

                        <td>
                            {emp.job_title?.department?.dept_name ?? 'N/A'}
                        </td>

                        <td>
                            {emp.job_title?.job_title ?? 'N/A'}
                        </td>

                        <td>{String(emp.joining_date ?? '')}</td>

                        <td className="place-items-center">
                            <p
                                className={
                                    emp.emp_status?.emp_status === 'Active'
                                        ? 'text-success'
                                        : emp.emp_status?.emp_status === 'On Leave'
                                            ? 'text-warn'
                                            : 'text-danger'
                                }
                            >
                                {emp.emp_status?.emp_status ?? 'N/A'}
                            </p>
                        </td>
                    </>
                )}
            />
        </div>
    );
};

export default Index;