
import React from 'react'
import Error from './Error'
import { Asterisk, LucideIcon } from 'lucide-react'

interface DateProps {
    name?: string
    id?: string
    label?: string
    required?: boolean,
    icon: LucideIcon
    value?: string | Date
    error?: string
    processing?: boolean
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
}

function Date({ name, id, label, icon: Icon, value, required, error, processing, onChange }: DateProps) {
    const formattedDate = value
        ? typeof value === 'string'
            ? value.split('T')[0]
            : value.toISOString().split('T')[0]
        : ''

    return (
        <div className="relative flex flex-col gap-1">
            <label htmlFor={id} className='text-[14px] font-semibold flex items-center gap-1'>
                <p>{label}</p>
                {required && <Asterisk size={14} className='text-danger' />}
            </label>
            <input
                value={formattedDate}
                onChange={onChange}
                type="date"
                disabled={processing}
                name={name}
                id={id}
                className={`${error ? 'bg-danger/20 border-danger/20' : 'bg-input-bg border-border'} 
                    pl-12 px-2 py-1 rounded-xl 
                    h-[50px] min-w-[200px] 
                    text-[16px] border-2 
                    [color-scheme:light] dark:[color-scheme:dark]
                    outline-none
                    focus:border-normal
                    `}
            />
            <div className='absolute top-1/2 -translate-y-1/2 left-4'>
                <Icon size={20} />
            </div>
            <div className='h-[20px]'>
                {error && <Error error={error} />}
            </div>
        </div>
    )
}

export default Date
