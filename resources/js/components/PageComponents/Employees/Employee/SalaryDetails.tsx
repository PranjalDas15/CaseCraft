import { CURRENCY } from '@/lib/assets'
import { Salary } from '@/types/types'
import React from 'react'

const SalaryDetails = ({ salary }: { salary: Salary }) => {
    const salDetails = [
        { head: "CTC Amount", amount: salary?.base_salary?.base_salary },
        { head: "EPFO Amount", amount: salary?.epf_amount },
        { head: "Insurance Amount", amount: salary?.insurance_amount },
        { head: "In-hand Amount", amount: salary?.final_salary },
    ]
    return (
        <div className='w-[500px] h-fit bg-secondary rounded-xl flex flex-col items-center gap-4 p-4'>
            <div className='text-center'>
                <h1 className='text-[30px] font-bold'>Salary Details</h1>
                <p className='text-[14px] text-text-secondary'>{salary?.salary_id}</p>
            </div>
            <div className='grid grid-cols-2 gap-5 w-full p-4 rounded-xl border border-primary bg-primary/30'>
                {
                    salDetails.map((detail, index) => (
                        <div key={index} className='text-center'>
                            <p className='text-[25px] font-light leading-[35px]'>{CURRENCY} {String(detail?.amount)}</p>
                            <h2 className='text-[12px] font-semibold text-text-highlight'>{detail.head}</h2>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default SalaryDetails