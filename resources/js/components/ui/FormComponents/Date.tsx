
import React from 'react'
import Error from './Error'

interface DateProps {
    name?: string
    id?: string
    label?: string
    value?: string | Date
    error?: string
    processing?: boolean
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
}

function Date({ name, id, label, value, error, processing, onChange }: DateProps) {
    const formattedDate = value
        ? typeof value === 'string'
            ? value.split('T')[0]
            : value.toISOString().split('T')[0]
        : ''

    return (
        <div className="flex flex-col gap-0.5">
            <label htmlFor={id} className="text-[12px] font-semibold">
                {label}
            </label>

            <input
                value={formattedDate}
                onChange={onChange}
                type="date"
                disabled={processing}
                name={name}
                id={id}
                className="px-2 py-1 rounded-lg h-[40px] w-[300px] bg-input border border-slate-500/50 outline-none"
            />
            <div className='h-[20px]'>
                {error && <Error error={error} />}
            </div>
        </div>
    )
}

export default Date
