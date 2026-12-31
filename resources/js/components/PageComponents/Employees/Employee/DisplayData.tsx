import BlankData from '@/components/ui/BlankData'
import { formatedValue } from '@/lib/actions/utils'
import React from 'react'
import StatusCrumb from './StatusCrumb'
interface DisplayProp {
    display: {
        head: string
        data: string | number | Date | undefined
    }[]
    grid?: string
    padding?: string
}

const DisplayData = ({ display, grid, padding }: DisplayProp) => {
    return (
        <div className={`grid ${grid} w-full`}>
            {display.map((i, index) => (
                <div key={index} className={`w-full flex gap-3 items-start border-t border-border ${padding ? padding : 'py-1.5'} text-[15px]`}>
                    <p className='w-[45%] text-nowrap font-bold'>{i.head}</p>
                    <div className='w-full text-wrap font-medium'>
                        {i.data ? i.head === "Employee Status" ? <StatusCrumb status={String(i.data)} /> : i.data instanceof Date ? i.data.toLocaleString() : i.data : <BlankData text={formatedValue(i.head)} />}
                    </div>
                </div>
            ))}
        </div>
    )
}

export default DisplayData