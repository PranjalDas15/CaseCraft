import React from 'react'
import Error from './Error'
import { Asterisk, BriefcaseBusiness, LucideIcon } from 'lucide-react'

interface SelectProps {
    name?: string
    id?: string
    value?: string
    options: {
        value: string,
        name: string
    }[]
    required?: boolean,
    label?: string
    icon: LucideIcon
    error?: string
    processing?: boolean
    onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void
}

const Select = ({ name, id, options, label, icon: Icon, required, value, error, processing, onChange }: SelectProps) => {
    return (
        <div className='relative flex flex-col gap-1'>
            <label htmlFor={id} className='text-[14px] font-semibold flex items-center gap-1'>
                <p>{label}</p>
                {required && <Asterisk size={14} className='text-danger' />}
            </label>
            <select
                disabled={processing}
                onChange={onChange}
                value={value ?? ''}
                name={name}
                id={id}
                className={`${error ? 'bg-danger/20 border-danger/20' : 'bg-input-bg border-border'} 
                    pl-12 px-2 py-1 
                    text-[16px] rounded-xl 
                    h-[50px] min-w-[200px] 
                    border-2 outline-none
                    focus:border-normal`}>
                <option value="" defaultChecked disabled className='bg-primary'>Select Job Title</option>
                {options.map((o, index) => (
                    <option key={index} value={o.value} className='bg-primary'>{o.name}</option>
                ))}
            </select>
            <div className='absolute top-1/2 -translate-y-1/2 left-4'>
                <Icon size={20} />
            </div>
            <div className='h-[20px]'>
                {error && <Error error={error} />}
            </div>
        </div>
    )
}

export default Select