import Button from '@/components/ui/Button'
import FormHeading from '@/components/ui/FormComponents/FormHeading'
import { useEmployee } from '@/context/EmployeeContext'
import { formatDate, formatDateAndTime, formatedValue, getAmount } from '@/lib/actions/utils'
import { CURRENCY } from '@/lib/assets'
import { Salary } from '@/types/tables'
import { ChevronDown, ChevronRight, ChevronUp, HeartPulse, Info, Landmark, RotateCw, Shield, Slash, TrendingUp, Wallet, Wallet2, X } from 'lucide-react'
import { useState } from 'react'

interface SalaryDetailsProps {
    salaryIncrementData: boolean
    handleSalaryIncrementData: () => void

}

const SalaryDetails = ({ salaryIncrementData, handleSalaryIncrementData }: SalaryDetailsProps) => {
    const { salary } = useEmployee();
    const [expandedRevision, setExpandedRevision] = useState<string | null>(null);

    const handleHiddenDetails = (id: string) => {
        setExpandedRevision(prev => prev === id ? null : id);
    };

    const SALARY_DETAILS = [
        {
            icon: Wallet,
            head: "CTC Amount",
            monthly_sal: getAmount(salary?.ctc_amount),
            annual_sal: getAmount(Number(salary?.ctc_amount) * 12),
            percentage: '',
            color: 'violet',
            sub_head: 'CTC Contribution',
        },
        {
            icon: Shield,
            head: "EPFO Amount",
            monthly_sal: getAmount(salary?.epf_amount),
            annual_sal: getAmount(Number(salary?.epf_amount) * 12),
            color: 'normal',
            percentage: '10%',
            sub_head: 'Employee deduction',
        },
        {
            icon: HeartPulse,
            head: "Insurance Amount",
            monthly_sal: getAmount(salary?.insurance_amount),
            annual_sal: getAmount(Number(salary?.insurance_amount) * 12),
            color: 'warn',
            percentage: '5%',
            sub_head: 'Insurance deduction',
        },
        {
            icon: Wallet2,
            head: "In Hand Amount",
            monthly_sal: getAmount(salary?.final_salary),
            annual_sal: getAmount(Number(salary?.final_salary) * 12),
            color: 'success',
            percentage: '85%',
            sub_head: 'Final take home',
        },
    ] as const;

    const iconColorClasses = {
        normal: 'group-hover:bg-normal text-normal group-hover:text-white bg-normal/20',
        warn: 'group-hover:bg-warn text-warn group-hover:text-white bg-warn/20',
        success: 'group-hover:bg-success text-success group-hover:text-white bg-success/20',
        violet: 'group-hover:bg-violet-500 text-violet-500 group-hover:text-white bg-violet-500/20',
    };



    return (

        <div className='card w-full min-h-0 h-full flex flex-col gap-3 overflow-hidden'>
            <div className='flex items-center justify-between '>
                <FormHeading head='Salary Information' body='View current monthly and annual salary breakdowns.' icon={Landmark} />
                <Button icon={salaryIncrementData ? ChevronDown : ChevronUp} label={salaryIncrementData ? 'Show less' : 'Show more'} width='200px' color='default' onClickFunc={() => handleSalaryIncrementData()} />
            </div>

            <div className='grid grid-cols-2 xl:grid-cols-4 gap-2'>
                {SALARY_DETAILS.map((sal, index) => (
                    <div
                        key={index}
                        className={`flex flex-col items-start gap-2  rounded-xl border border-border`}
                    >
                        <div className='w-full flex gap-2 items-center border-b border-border p-3'>
                            <div className={`${iconColorClasses[sal.color]} p-2 rounded-full`}>
                                <sal.icon size={25} />
                            </div>
                            <h2 className='font-semibold text-text-secondary'>{sal.head}</h2>
                        </div>
                        <div className='flex gap-2 items-start w-full p-3'>
                            {/* Monthly */}
                            <div className='w-fit flex flex-col gap-2'>
                                <p className='text-[25px] leading-[25px]  font-semibold opacity-90'>{sal.monthly_sal}</p>
                                <p className='text-[10px] font-semibold text-text-secondary uppercase'>
                                    Monthly
                                </p>
                            </div>
                            <p className='w-fit text-[28px] leading-[28px]'>/</p>
                            {/* Annual */}
                            <div className='w-fit flex flex-col gap-2'>
                                <p className='text-[25px] leading-[25px]  font-semibold'>{sal.annual_sal}</p>
                                <p className='text-[10px] font-semibold text-text-secondary uppercase'>
                                    Annual
                                </p>
                            </div>


                        </div>
                        {/*Sub head*/}
                        <div className='w-full p-2 border-t border-border pt-2 flex items-center justify-between'>
                            <p className='text-[10px] text-text-secondary'>
                                {sal.sub_head}
                            </p>
                            <p className='text-sm font-bold text-normal'>
                                {sal.percentage}
                            </p>
                        </div>
                    </div>
                ))}
            </div>


            {/* Salary Increment History */}
            <div className={`${salaryIncrementData ? 'h-full min-h-0' : 'h-0 opacity-0'} flex flex-col transition-all transition-setting-1 overflow-y-auto custom-scrollbar`}>
                <>
                    <FormHeading head='Salary Increment History' body='Track employee salary and promotion changes over time.' icon={TrendingUp} />
                    {salary?.increments?.length !== 0 ?
                        < div className='flex flex-col gap-2 '>
                            {
                                salary?.increments?.map((inc) => {
                                    const INC_VALS = [
                                        { label: "Revision Type", value: formatedValue(inc?.revision_type) },
                                        { label: "Increment Amount", value: (CURRENCY + " " + inc?.increment_amount) },
                                        { label: "Increment Percentage", value: (inc?.increment_perc + " " + "%") },
                                        { label: "Effective From", value: formatDate(inc?.effective_from) },
                                    ]

                                    const SAL_INCREMENTS = [
                                        { label: "CTC Amount", from_val: inc?.previous_ctc, to_val: inc?.new_ctc },
                                        { label: "EPFO Amount", from_val: inc?.previous_epf, to_val: inc?.new_epf },
                                        { label: "Insurance Amount", from_val: inc?.previous_insurance, to_val: inc?.new_insurance },
                                        { label: "Final Amount", from_val: inc?.previous_final_salary, to_val: inc?.new_final_salary },
                                    ]

                                    const SAL_PROMOTION = [
                                        { label: "Department", from_val: inc?.previous_job_title?.department?.dept_name, to_val: inc?.new_job_title?.department?.dept_name },
                                        { label: "Job Title", from_val: inc?.previous_job_title?.job_title, to_val: inc?.new_job_title?.job_title }
                                    ]
                                    return (

                                        <div
                                            key={inc.increment_id}
                                            className={`relative ${expandedRevision ? 'h-full' : 'h-[120px]'} overflow-visible border border-border rounded-xl flex flex-col gap-2 transition-all transition-setting-1`}
                                        >
                                            <button
                                                type="button"
                                                onClick={() => handleHiddenDetails(inc.increment_id)}
                                                className='absolute bottom-2 right-2 rounded-full bg-normal hover:bg-normal-hover active:bg-normal-clicked p-2 text-white shadow-lg transition-all transition-setting-1'
                                            >
                                                {expandedRevision === inc.increment_id
                                                    ? <ChevronUp />
                                                    : <ChevronDown />
                                                }
                                            </button>
                                            <div className='flex justify-between px-2 py-3 border-b border-border'>
                                                <h1 className='font-bold text-[18px]'>{inc?.increment_id}</h1>
                                                <span className='flex gap-2 items-center bg-normal/20 px-2 py-0.5 text-[12px] rounded-xl'>
                                                    <RotateCw size={14} />
                                                    <p className='uppercase'>{formatDateAndTime(inc?.updated_at)}</p>
                                                </span>
                                            </div>
                                            <div className='flex flex-col gap-3 p-2'>
                                                <div className='grid grid-cols-4 gap-3'>
                                                    {
                                                        INC_VALS.map((val, index) => (
                                                            <div key={index}>
                                                                <h1 className='uppercase text-[12px] text-normal font-medium'>{val?.label}</h1>
                                                                <h1 className='font-medium'>{val?.value}</h1>
                                                            </div>
                                                        ))
                                                    }
                                                </div>

                                                {/* Hidden Values */}
                                                <div
                                                    className={`flex flex-col gap-3 w-full overflow-hidden ${expandedRevision === inc.increment_id
                                                        ? 'h-full min-h-0'
                                                        : 'h-0'
                                                        }  transition-all transition-setting-1`}
                                                >

                                                    {/* Changed Amounts */}
                                                    <div className='grid grid-cols-4 gap-3'>
                                                        {
                                                            SAL_INCREMENTS.map((sal, index) => (
                                                                <div key={index} className='flex flex-col'>
                                                                    <h3 className='uppercase text-[12px] text-normal font-bold'>{sal.label}</h3>
                                                                    <span className='flex items-center gap-0.5'>
                                                                        <p className='text-text-secondary font-medium' >{CURRENCY} {sal.from_val}</p>
                                                                        <ChevronRight />
                                                                        <p className='font-medium'>{CURRENCY} {sal.to_val}</p>
                                                                    </span>
                                                                </div>
                                                            ))
                                                        }
                                                    </div>
                                                    <div className='grid grid-cols-2 gap-3 w-full'>
                                                        {
                                                            SAL_PROMOTION.map((sal, index) => (
                                                                <div key={index} className='flex flex-col'>
                                                                    <h3 className='uppercase text-[12px] text-normal font-bold'>{sal.label}</h3>
                                                                    <span className='flex items-center gap-0.5'>
                                                                        <p className='text-text-secondary font-medium'> {sal.from_val}</p>
                                                                        <ChevronRight />
                                                                        <p className='font-medium'>{sal.to_val}</p>
                                                                    </span>
                                                                </div>
                                                            ))
                                                        }
                                                    </div>

                                                    <div className='col-span-2 font-medium'>
                                                        <h1 className='uppercase text-[12px] text-normal'>Remarks</h1>
                                                        <h1 className='text-text-secondary'>{inc?.remark}</h1>
                                                    </div>
                                                </div>
                                            </div>


                                        </div>
                                    )
                                })
                            }
                        </div>
                        :
                        <div className='min-h-[180px] flex flex-col items-center justify-center gap-2 text-center border border-dashed border-border rounded-xl'>
                            <div className='p-3 rounded-full bg-normal/10 text-normal'>
                                <TrendingUp size={24} />
                            </div>

                            <h3 className='font-semibold text-text-primary'>
                                No Salary History
                            </h3>

                            <p className='text-sm text-text-secondary'>
                                No salary increments or promotions have been recorded yet.
                            </p>
                        </div>
                    }
                </>
            </div>

        </div >
    )
}

export default SalaryDetails