
import { useMemo, useState } from 'react';
import { Employees } from '@/types/types';
import { router } from '@inertiajs/react';
import { Dot, ArrowUp, ArrowDown, ArrowUpDown } from 'lucide-react';

interface Props {
    employees: Employees[];
    searchTerm: string;
}

type SortKey =
    | 'emp_id'
    | 'first_name'
    | 'department'
    | 'job_title'
    | 'joining_date'
    | 'status';

function Table({ employees, searchTerm }: Props) {
    const [sortConfig, setSortConfig] = useState<{
        key: SortKey;
        direction: 'asc' | 'desc';
    } | null>(null);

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
        setSortConfig((prev) => ({
            key,
            direction:
                prev?.key === key && prev.direction === 'asc'
                    ? 'desc'
                    : 'asc',
        }));
    };

    const getSortValue = (
        emp: Employees,
        key: SortKey
    ): string => {
        switch (key) {
            case 'emp_id':
                return String(emp.emp_id ?? '');

            case 'first_name':
                return `${emp.first_name ?? ''} ${emp.last_name ?? ''}`;

            case 'department':
                return emp.job_title?.department?.dept_name ?? '';

            case 'job_title':
                return emp.job_title?.job_title ?? '';

            case 'joining_date':
                return String(emp.joining_date ?? '');

            case 'status':
                return emp.emp_status?.emp_status ?? '';
        }
    };

    const filteredEmployees = useMemo(() => {
        const query = searchTerm.trim().toLowerCase();

        return employees.filter((emp) => {
            const searchableValues = [
                emp.emp_id,
                emp.first_name,
                emp.last_name,
                `${emp.first_name ?? ''} ${emp.last_name ?? ''}`,
                emp.job_title?.department?.dept_name,
                emp.job_title?.job_title,
                emp.joining_date,
                emp.emp_status?.emp_status,
            ];

            return searchableValues.some((value) =>
                String(value ?? '').toLowerCase().includes(query)
            );
        });
    }, [employees, searchTerm]);

    const sortedEmployees = useMemo(() => {
        const result = [...filteredEmployees];

        if (!sortConfig) return result;

        result.sort((a, b) => {
            const valueA = getSortValue(a, sortConfig.key);
            const valueB = getSortValue(b, sortConfig.key);

            const comparison = valueA.localeCompare(valueB, undefined, {
                numeric: true,
                sensitivity: 'base',
            });

            return sortConfig.direction === 'asc'
                ? comparison
                : -comparison;
        });

        return result;
    }, [filteredEmployees, sortConfig]);

    return (
        <div className="w-full h-full bg-secondary rounded-xl p-4 overflow-auto">
            <table className="w-full">
                <thead className="border-b dark:border-slate-200/40">
                    <tr>
                        {tableHead.map((heading) => (
                            <th
                                key={heading.label}
                                className="py-2 px-2 whitespace-nowrap"
                            >
                                {heading.key ? (
                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleSort(heading.key!)
                                        }
                                        className="inline-flex items-center justify-center gap-1 hover:text-blue-400 transition-colors transition-setting-1 cursor-pointer"
                                    >
                                        {heading.label}

                                        {sortConfig?.key === heading.key ? (
                                            sortConfig.direction === 'asc' ? (
                                                <ArrowUp size={15} />
                                            ) : (
                                                <ArrowDown size={15} />
                                            )
                                        ) : (
                                            <ArrowUpDown
                                                size={15}
                                                className="opacity-40"
                                            />
                                        )}
                                    </button>
                                ) : (
                                    heading.label
                                )}
                            </th>
                        ))}
                    </tr>
                </thead>

                <tbody>
                    {sortedEmployees.length > 0 ? (
                        sortedEmployees.map((emp, index) => (
                            <tr
                                onClick={() => onClickFunc(emp.emp_id)}
                                key={emp.emp_id}
                                className="hover:bg-primary border-b border-primary/90 cursor-pointer text-center"
                            >
                                <td className="py-2">{index + 1}</td>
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
                                    <Dot
                                        size={40}
                                        className={
                                            emp.emp_status?.emp_status === 'Active'
                                                ? 'text-green-500'
                                                : 'text-red-500'
                                        }
                                    />
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td
                                colSpan={tableHead.length}
                                className="py-8 text-center text-slate-500"
                            >
                                No employees found.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default Table;
