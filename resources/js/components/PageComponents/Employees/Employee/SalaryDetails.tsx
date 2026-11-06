

import { CURRENCY } from '@/lib/assets'
import { Salary } from '@/types/types'
import { Coins, HeartPulse, Shield, Wallet } from 'lucide-react'

const SalaryDetails = ({ salary }: { salary: Salary }) => {
    const salDetails = [
        {
            head: "CTC Amount",
            amount: Math.round(Number(salary?.base_salary?.base_salary ?? 0)),
            icon: Coins,
            color: 'yellow'
        },
        {
            head: "EPFO Amount",
            amount: Math.round(Number(salary?.epf_amount ?? 0)),
            icon: Shield,
            color: 'green'
        },
        {
            head: "Insurance Amount",
            amount: Math.round(Number(salary?.insurance_amount ?? 0)),
            icon: HeartPulse,
            color: 'red'
        },
        {
            head: "In-hand Amount",
            amount: Math.round(Number(salary?.final_salary ?? 0)),
            icon: Wallet,
            color: 'blue'
        },
    ] as const;

    const textColorClasses = {
        yellow: 'text-yellow-500',
        green: 'text-green-500',
        red: 'text-danger',
        blue: 'text-blue-500',
    };

    const bgColorClasses = {
        yellow: 'bg-yellow-500/20',
        green: 'bg-green-500/20',
        red: 'bg-danger/20',
        blue: 'bg-blue-500/20',
    };

    return (
        <div className='w-full min-w-0 h-[55%] bg-secondary border border-border rounded-xl flex flex-col items-center gap-4 py-3 p-2 sm:p-4'>

            <div className='w-full text-center'>
                <h1 className='text-[25px] font-bold'>Salary Details</h1>
                <p className='text-xs sm:text-sm text-text-secondary'>
                    {salary?.salary_id}
                </p>
            </div>

            <div className='grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 xl:gap-5 place-items-center w-full'>

                {salDetails.map((detail) => (
                    <div
                        key={detail.head}
                        className='w-full p-3 sm:p-3 xl:p-4 rounded-xl flex flex-col sm:flex-row items-center justify-center gap-3 bg-primary/30 border border-border'
                    >
                        <div className={`${bgColorClasses[detail.color]} rounded-full p-2 sm:p-3 shrink-0`}>
                            <detail.icon
                                className={`${textColorClasses[detail.color]} w-5 h-5 sm:w-6 sm:h-6`}
                            />
                        </div>

                        <div className='sm:w-full'>
                            <p className='text-center sm:text-left font-semibold leading-tight whitespace-nowrap text-[24px] sm:text-[15px] lg:text-[30px]'>
                                {CURRENCY} {detail.amount.toLocaleString('en-IN')}
                            </p>

                            <h2 className='text-center sm:text-left text-[11px] sm:text-xs text-text-secondary mt-1'>
                                {detail.head}
                            </h2>
                        </div>
                    </div>
                ))}

            </div>
        </div>
    )
}

export default SalaryDetails
