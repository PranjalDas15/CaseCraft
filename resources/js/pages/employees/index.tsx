import { useState } from 'react';
import { Link, router, usePage } from '@inertiajs/react';
// import UtilityBar from '@/components/PageComponents/Employees/UtilityBar';
import Table from '@/components/ui/Table';
import { EmployeesSortKey, FilterGroup, InertiaProps, PaginationLink } from '@/types/types';
import { formatDate } from '@/lib/actions/utils';
import StatusCrumb from '@/components/PageComponents/Employees/Employee/StatusCrumb';
import UtilityBar from '@/components/ui/UtitlityBar';
import { ArrowRight, UserPlus } from 'lucide-react';
import { WORK_LOCATION_OPTIONS } from '@/assets/assets';

interface Employees {
    emp_id: string;
    first_name: string;
    last_name: string;

    employment?: {
        emp_start_date: string;
        job_title?: {
            job_title: string;
            department?: {
                dept_name: string;
            };
        };
        emp_status?: {
            emp_status: string;
        };
    } | null;
}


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
    const { appData } = usePage<InertiaProps>().props;
    const sort = filters.sort as EmployeesSortKey;
    const direction = filters.direction;
    const tableHead: {
        label: string;
        key: EmployeesSortKey | null;
    }[] = [
            { label: 'S.No', key: null },
            { label: 'Employee ID', key: 'emp_id' },
            { label: 'Employee Name', key: 'first_name' },
            { label: 'Department', key: 'department' },
            { label: 'Job Title', key: 'job_title' },
            { label: 'Joining Date', key: 'joining_date' },
            { label: 'Action', key: 'action' },
        ];

    const filterList: FilterGroup[] = [
        {
            label: "Department",
            key: "department",
            type: "checkbox",
            options: appData.departments.map((dept) => ({
                label: dept.dept_name,
                value: dept.dept_id
            }))
        },
        {
            label: "Job Title",
            key: "material",
            type: "checkbox",
            options: appData.jobTitles.map((job) =>
            ({
                label: job.job_title,
                value: job.job_title_id
            })
            )
        },
        {
            label: "Work Location",
            key: "work_location",
            type: "checkbox",
            options: WORK_LOCATION_OPTIONS.map((opt) => ({
                label: opt.name,
                value: opt.value
            }))
        },
        {
            label: "Employment Type",
            key: "emp_type",
            type: "checkbox",
            options: appData.employementTypes.map((type) => ({
                label: type.emp_type,
                value: type.emp_type_id
            }))
        },
    ]

    const handleSort = (key: EmployeesSortKey) => {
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
                buttonIcon={UserPlus}
                buttonLabel='Add Employee'
                buttonRoute='/employees/add_employee'
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                utilityName='Employees'
                utilityRoute='/employees'
                filterList={filterList}
            />

            <Table<Employees, EmployeesSortKey>
                data={employees.data}
                links={employees.links}
                search={filters.search ?? ''}
                sort={sort}
                direction={direction}
                tableHead={tableHead}
                handleSort={handleSort}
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
                            {emp.employment?.job_title?.department?.dept_name ?? 'N/A'}
                        </td>

                        <td>
                            {emp.employment?.job_title?.job_title ?? 'N/A'}
                        </td>

                        <td>
                            {emp.employment?.emp_start_date
                                ? formatDate(emp.employment?.emp_start_date)
                                : 'N/A'}
                        </td>

                        <td className="place-items-center group-hover:text-white">
                            <Link
                                href={`/employees/${emp.emp_id}`}
                                prefetch
                                className='flex gap-1 text-normal group-hover:text-white'
                            >
                                <p>Visit</p>
                                <ArrowRight />
                            </Link>
                        </td>
                    </>
                )}

            />
        </div>
    );
};

export default Index;