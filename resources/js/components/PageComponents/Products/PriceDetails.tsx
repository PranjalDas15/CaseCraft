import FormHeading from '@/components/ui/FormComponents/FormHeading'
import { CURRENCY } from '@/lib/assets'
import { IndianRupee } from 'lucide-react'
import React from 'react'

const PriceDetails = () => {
    return (
        <div className='h-fit w-full bg-secondary rounded-xl'>
            <FormHeading head='Final Price' icon={IndianRupee} />
            <div className='flex gap-2'>
                <div>
                    <h3>MRP</h3>
                    <p>{CURRENCY}123</p>
                </div>
                <div>
                    <h3>Discount Amount</h3>
                    <p>{CURRENCY}3</p>
                </div>
                <div>
                    <h3>Final Amount</h3>
                    <p>{CURRENCY}120</p>
                </div>
            </div>
        </div>
    )
}

export default PriceDetails