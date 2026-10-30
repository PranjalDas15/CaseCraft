import React from 'react'
import Error from './Error'

interface SelectProps {
    name?: string
    id?: string
    value?: string
    options: {
        value: string,
        name: string
    }[]
    label?: string
    error?: string
    processing?: boolean
    onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void
}
function Select({ name, id, options, label, value, error, processing, onChange }: SelectProps) {
    return (
        <div className='flex flex-col gap-0.5'>
            <label htmlFor={id} className='text-[12px] font-semibold'>{label}</label>
            <select disabled={processing} onChange={onChange} value={value ?? ''} name={name} id={id} className='px-2 py-1 rounded-lg h-[40px] w-[300px] bg-input border border-slate-500/50 outline-none'>
                <option value="" defaultChecked disabled>Select Job Title</option>
                {options.map((o, index) => (
                    <option key={index} value={o.value}>{o.name}</option>
                ))}
            </select>
            <div className='h-[20px]'>
                {error && <Error error={error} />}
            </div>
        </div>
    )
}

export default Select