
import FormHeading from '@/components/ui/FormComponents/FormHeading';
import { formatDate } from '@/lib/actions/utils';
import { CURRENCY } from '@/lib/assets';
import {
    ArrowRight,
    Building,
    Calendar,
    HandCoins,
    IndianRupee,
    Layers,
    Link,
    Percent,
    Shield,
    Tag,
    TrendingDown,
    TrendingUp,
    Triangle,
    Umbrella,
    Wallet
} from 'lucide-react';
import { useEmployee } from '@/context/EmployeeContext';
import { usePage } from '@inertiajs/react';
import { BaseSalary, Department, JobTitle } from '@/types/tables';
import { EPF_PERC, FIN_SAL_PERC, INS_PERC } from '@/assets/assets';

interface UpdateChangesProps {
    data?: {
        revision_type: string;
        increment_amount: string;
        increment_perc: string;
        bs_id: string;
        new_job_title_id: string;
        effective_from: string;
        remark: string;
        department_id: string;
    };
}

const UpdateChanges = ({ data }: UpdateChangesProps) => {
    const { employee, salary } = useEmployee();
    const { appData } = usePage<{
        appData:
        {
            departments: Department[],
            jobTitles: JobTitle[],
            baseSalaries: BaseSalary[],
        }
    }>().props;


    // Current salary
    const CURRENT_CTC = Number(salary?.ctc_amount ?? 0);

    // Selected department and job title
    const NEW_DEPT = appData.departments.find(
        (d) => d.dept_id === data?.department_id
    );

    const NEW_JOB_TITLE = appData.jobTitles.find(
        (j) => j.job_title_id === data?.new_job_title_id
    );

    // Check whether a different job title has been selected
    const SELECTED_JOB_TITLE =
        !!data?.new_job_title_id &&
        data.new_job_title_id !== employee?.employment?.job_title_id;

    // Check whether a valid, non-zero increment has been entered
    const INCREMENT_VALUE = Number(data?.increment_amount);

    const HAS_INCREMENT =
        data?.increment_amount !== undefined &&
        data?.increment_amount !== '' &&
        Number.isFinite(INCREMENT_VALUE) &&
        INCREMENT_VALUE !== 0;

    // Selected base salary
    const SELECTED_BASE_SALARY = appData.baseSalaries.find(
        (bs) => bs.bs_id === data?.bs_id
    );

    // Calculate revised CTC only when a valid revision is selected
    const NEW_CTC: number | null =
        data?.revision_type === 'increment' && HAS_INCREMENT
            ? CURRENT_CTC + INCREMENT_VALUE
            : data?.revision_type === 'promotion' &&
                SELECTED_JOB_TITLE &&
                !!data?.bs_id &&
                !!SELECTED_BASE_SALARY
                ? Number(SELECTED_BASE_SALARY.base_salary)
                : null;

    // Salary breakdown - calculate only when NEW_CTC is available
    const NEW_EPF =
        NEW_CTC !== null
            ? Number((NEW_CTC * EPF_PERC).toFixed(2))
            : null;

    const NEW_INSURANCE =
        NEW_CTC !== null
            ? Number((NEW_CTC * INS_PERC).toFixed(2))
            : null;

    const NEW_FINAL_SAL =
        NEW_CTC !== null
            ? Number((NEW_CTC * FIN_SAL_PERC).toFixed(2))
            : null;

    // Calculate overall increment only when a revision is ready
    const INCREMENT_AMOUNT =
        NEW_CTC !== null
            ? NEW_CTC - CURRENT_CTC
            : null;

    const INCREMENT_PERC =
        INCREMENT_AMOUNT !== null && CURRENT_CTC > 0
            ? ((INCREMENT_AMOUNT / CURRENT_CTC) * 100).toFixed(2)
            : null;

    // Preview conditions
    const IS_PROMOTION =
        data?.revision_type === 'promotion' &&
        SELECTED_JOB_TITLE;

    const HAS_SALARY_CHANGE = NEW_CTC !== null;

    // Promotion details
    const PROMOTION_VALS = [
        {
            label: 'Current Assignment',
            dept_label: 'Department',
            dept_val: employee?.employment?.job_title?.department?.dept_name,
            job_label: 'Job Title',
            job_val: employee?.employment?.job_title?.job_title
        },
        {
            label: 'New Assignment',
            dept_label: 'Department',
            dept_val: NEW_DEPT?.dept_name,
            job_label: 'Job Title',
            job_val: NEW_JOB_TITLE?.job_title
        }
    ];

    // Revised salary breakdown
    const INCREMENTS_VALS = [
        {
            label: 'CTC Amount',
            old_val: salary?.ctc_amount,
            new_val: NEW_CTC,
            icon: Tag
        },
        {
            label: 'EPFO Amount',
            old_val: salary?.epf_amount,
            new_val: NEW_EPF,
            icon: Shield
        },
        {
            label: 'Insurance Amount',
            old_val: salary?.insurance_amount,
            new_val: NEW_INSURANCE,
            icon: Umbrella
        },
        {
            label: 'Final Amount',
            old_val: salary?.final_salary,
            new_val: NEW_FINAL_SAL,
            icon: Wallet
        }
    ];

    // Bottom summary cards
    const MISC_VALS = [
        {
            label: 'Increment Amount',
            value:
                INCREMENT_AMOUNT === null
                    ? '-'
                    : `${INCREMENT_AMOUNT < 0 ? '- ' : ''}${CURRENCY} ${Math.abs(INCREMENT_AMOUNT).toFixed(2)}`,
            icon:
                INCREMENT_AMOUNT !== null && INCREMENT_AMOUNT < 0
                    ? TrendingDown
                    : TrendingUp
        },
        {
            label: 'Increment Percentage',
            value: INCREMENT_PERC !== null
                ? `${INCREMENT_PERC}%`
                : '-',
            icon: Percent
        },
        {
            label: 'Effective From',
            value: formatDate(
                data?.effective_from ? data.effective_from : '--'
            ),
            icon: Calendar
        }
    ];

    return (
        <div className='flex flex-col gap-3 w-full'>

            <FormHeading
                head='Salary Revision Preview'
                body='Review the updated compensation and designation changes before applying.'
                icon={Layers}
            />

            {/* Designation Changes */}
            <div className='card min-h-0 h-full flex flex-col'>
                <FormHeading
                    head='Designation Change'
                    body='Change in department and job title.'
                    icon={Link}
                />

                {IS_PROMOTION
                    ? (
                        <div className='flex flex-col gap-3'>
                            <div className='relative grid grid-cols-2 gap-[50px]'>
                                {PROMOTION_VALS.map((val, index) => (
                                    <div
                                        key={index}
                                        className={`${index === 1
                                            ? 'text-normal bg-normal/10 border border-normal/40'
                                            : 'text-text-secondary bg-gray-500/10 border border-gray-500/40'
                                            } flex flex-col py-2 rounded-xl`}
                                    >
                                        <h2 className='text-[12px] font-semibold px-2'>
                                            {val.label}
                                        </h2>

                                        <div className='py-2 flex items-center'>
                                            <div className='flex flex-col gap-0.5 w-full px-5'>
                                                <p className='font-bold text-[14px] text-text-primary'>
                                                    {val.dept_val}
                                                </p>
                                                <p className='text-text-secondary text-[12px]'>
                                                    {val.dept_label}
                                                </p>
                                            </div>

                                            <div className='flex flex-col gap-0.5 w-full px-5 border-l'>
                                                <p className='font-bold text-[14px] text-text-primary'>
                                                    {val.job_val}
                                                </p>
                                                <p className='text-text-secondary text-[12px]'>
                                                    {val.job_label}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ))}

                                <div className='absolute left-1/2 -translate-1/2 top-1/2 -translate-y-1/2 z-10 size-8 rounded-full bg-normal text-white flex items-center justify-center shadow-md'>
                                    <ArrowRight size={18} />
                                </div>
                            </div>
                        </div>
                    )
                    : (
                        <div className='flex flex-col items-center justify-center h-full w-full gap-3 text-text-secondary'>
                            <Building />
                            <p>The New Job Title has not been assigned yet.</p>
                        </div>
                    )}
            </div>

            {/* Compensation Changes */}
            <div className='card min-h-0 h-full flex flex-col'>
                <FormHeading
                    head='Compensation Changes'
                    body='Current vs. revised salary breakdown.'
                    icon={HandCoins}
                />

                {HAS_SALARY_CHANGE
                    ? (
                        <div className='flex flex-col gap-3'>
                            <table className='w-full overflow-hidden rounded-xl text-sm'>
                                <thead className='bg-primary rounded-xl'>
                                    <tr>
                                        <th className='py-1.5 px-2 text-left'>
                                            Salary Component
                                        </th>
                                        <th className='py-1.5 px-2 text-left'>
                                            Current Amount
                                        </th>
                                        <th className='py-1.5 px-2 text-left'>
                                            Revised Amount
                                        </th>
                                        <th className='py-1.5 px-2 text-left'>
                                            Change
                                        </th>
                                    </tr>
                                </thead>

                                <tbody className='bg-primary/40'>
                                    {INCREMENTS_VALS.map((val, index) => {
                                        const oldAmount = Number(val.old_val ?? 0);
                                        const newAmount = Number(val.new_val ?? 0);

                                        const change = newAmount - oldAmount;

                                        const percentage = oldAmount > 0
                                            ? (change / oldAmount) * 100
                                            : 0;

                                        const isPositive = change > 0;
                                        const isNegative = change < 0;

                                        const changeColor = isPositive
                                            ? 'text-success bg-success/10 border-success/40'
                                            : isNegative
                                                ? 'text-danger bg-danger/10 border-danger/40'
                                                : 'text-text-secondary bg-gray-500/10 border-gray-500/40';

                                        const Icon = val.icon;

                                        return (
                                            <tr
                                                key={index}
                                                className='border-b border-border'
                                            >
                                                <td className='py-1.5 px-2 font-semibold'>
                                                    <div className='flex gap-2 items-center'>
                                                        <Icon
                                                            size={20}
                                                            className='text-normal'
                                                        />
                                                        {val.label}
                                                    </div>
                                                </td>

                                                <td className='py-1.5 px-2 font-medium'>
                                                    {CURRENCY} {oldAmount.toFixed(2)}
                                                </td>

                                                <td className='py-1.5 px-2 font-medium'>
                                                    {CURRENCY} {newAmount.toFixed(2)}
                                                </td>

                                                <td className='py-1.5 px-2'>
                                                    <span className={`text-xs w-fit px-2 py-0.5 rounded-full font-semibold flex items-center gap-1 border ${changeColor}`}>
                                                        {isPositive
                                                            ? <Triangle className='fill-current' size={10} />
                                                            : isNegative
                                                                ? <Triangle className='fill-current rotate-180' size={10} />
                                                                : null
                                                        }

                                                        {isNegative ? '- ' : ''}
                                                        {CURRENCY} {Math.abs(change).toFixed(2)}

                                                        <span>
                                                            ({percentage.toFixed(2)}%)
                                                        </span>
                                                    </span>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    )
                    : (
                        <div className='flex flex-col items-center justify-center h-full w-full gap-3 text-text-secondary'>
                            <IndianRupee />
                            <p>The Increment Amount has not been provided yet.</p>
                        </div>
                    )}
            </div>

            {/* Summary Cards */}
            <div className='min-h-0 h-full flex w-full gap-3'>
                {MISC_VALS.map((val, index) => {
                    const isEffectiveDate = val.label === 'Effective From';

                    const isNeutral =
                        isEffectiveDate ||
                        INCREMENT_AMOUNT === null ||
                        INCREMENT_AMOUNT === 0;

                    const colorClass = isNeutral
                        ? 'text-normal bg-normal/20 border-normal/40'
                        : INCREMENT_AMOUNT > 0
                            ? 'text-success bg-success/10 border-success/40'
                            : 'text-danger bg-danger/10 border-danger/40';

                    const textColor = colorClass.split(' ')[0];

                    const Icon = val.icon;

                    return (
                        <div
                            key={index}
                            className='card flex flex-col gap-3 w-full'
                        >
                            <div className={`${colorClass} border p-2 rounded-xl w-fit`}>
                                <Icon size={20} />
                            </div>

                            <div className='flex flex-col gap-1'>
                                <h3 className='text-[14px]'>
                                    {val.label}
                                </h3>

                                <p className={`${textColor} text-[20px] font-bold`}>
                                    {val.value}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>

        </div>
    );
};

export default UpdateChanges;
