import React from 'react'
import Error from './Error'
import { Asterisk, LucideIcon } from 'lucide-react'

interface InputProps {
    name?: string
    id?: string
    type?: string
    label?: string
    icon: LucideIcon
    required?: boolean,
    value?: string
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
    placeholder?: string
    error?: string
    processing?: boolean
    className?: string
}

function Input({ name, id, icon: Icon, type, required, label, placeholder, value, error, processing, onChange, className }: InputProps) {
    return (
        <div className={`${className} w-full h-fit relative flex flex-col gap-1 `}>
            <label htmlFor={id} className='text-[14px] font-semibold flex items-center gap-1'>
                <p>{label}</p>
                {required && <Asterisk size={14} className='text-danger' />}
            </label>
            <input
                disabled={processing}
                value={value ?? ''}
                onChange={onChange}
                type={type} name={name}
                id={id}
                placeholder={placeholder}
                className={`${error ? 'bg-danger/20 border-danger/20' : 'bg-input-bg border-border'} 
                    ${processing && 'opacity-60 cursor-not-allowed'}
                    pl-12 px-2 py-1
                    rounded-xl 
                    h-[50px] 
                    border-2
                    min-w-[200px] 
                    outline-none
                    focus:border-normal/50`} />
            <div className='absolute top-1/2 -translate-y-1/2 left-4'>
                <Icon size={20} className={`${processing && 'opacity-60 pointer-events-none'} ${value ? 'text-normal' : error ? 'text-danger' : 'text-text-primary'}`} />
            </div>
            <div className='min-h-[20px]'>
                {error && <Error error={error} />}
            </div>
        </div>
    )
}

export default Input