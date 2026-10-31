import { Employees } from '@/types/types';
import { router } from '@inertiajs/react';
import { Dot, ArrowUp, ArrowDown, ArrowUpDown } from 'lucide-react';
import Pagination from './Pagination';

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
    employees: Employees[];
    links: PaginationLink[];
    from: number | null;
    search: string;
    sort: SortKey;
    direction: 'asc' | 'desc';
}

function Table({
    employees,
    links,
    from,
    search,
    sort,
    direction,
}: Props) {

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
                search: search || undefined,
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
        <div className="w-full h-full min-w-0 bg-secondary border border-border rounded-xl p-3 sm:p-4 overflow-auto">
            <table className="w-full min-w-[1100px] rounded-xl bg-table-primary/50 border-collapse rounded-xl overflow-hidden">
                <thead className="">
                    <tr className='bg-table-primary'>
                        {tableHead.map((heading) => (
                            <th
                                key={heading.label}
                                className="py-2 px-2 whitespace-nowrap"
                            >
                                {heading.key ? (
                                    <button
                                        type="button"
                                        onClick={() => handleSort(heading.key!)}
                                        className="inline-flex items-center justify-center gap-1 transition-colors transition-setting-1 cursor-pointer"
                                    >
                                        {heading.label}

                                        {sort === heading.key ? (
                                            direction === 'asc' ? (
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
                    {employees.length > 0 ? (
                        employees.map((emp, index) => (
                            <tr
                                onClick={() => onClickFunc(emp.emp_id)}
                                key={emp.emp_id}
                                className={`hover:bg-normal hover:text-white ${index !== employees.length - 1 ? 'border-b border-primary/90' : 'border-none'} rounded-xl overflow-hidden cursor-pointer text-center`}
                            >
                                <td className="py-2">
                                    {(from ?? 1) + index}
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

                                <td>
                                    {String(emp.joining_date ?? '')}
                                </td>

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
            <Pagination links={links} />
        </div>
    );
}

export default Table;
