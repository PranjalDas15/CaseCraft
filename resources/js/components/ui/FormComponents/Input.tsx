import React from 'react'
import Error from './Error'

interface InputProps {
    name?: string
    id?: string
    label?: string
    value?: string
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
    placeholder?: string
    error?: string
    processing?: boolean
}

function Input({ name, id, label, placeholder, value, error, processing, onChange }: InputProps) {
    return (
        <div className='flex flex-col gap-0.5'>
            <label htmlFor={id} className='text-[12px] font-semibold'>{label}</label>
            <input disabled={processing} value={value ?? ''} onChange={onChange} type="text" name={name} id={id} placeholder={placeholder} className='px-2 py-1 rounded-lg h-[40px] w-[300px] bg-input border border-slate-500/50 outline-none' />
            <div className='h-[20px]'>
                {error && <Error error={error} />}
            </div>
        </div>
    )
}

export default Input