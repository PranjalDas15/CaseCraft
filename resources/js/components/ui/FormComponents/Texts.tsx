import React from 'react'
import { CURRENCY } from '../../../lib/assets'

interface TextsProps {
    head: string
    value: string | number
}

function Texts({ head, value }: TextsProps) {
    return (
        <div className='space-y-1 text-center rounded-xl bg-secondary p-2'>
            <p className='text-[18px] font-bold'>{value ? CURRENCY + value : 0}</p>
            <p className='text-[12px] font-semibold'>{head}</p>
        </div>
    )
}

export default Texts