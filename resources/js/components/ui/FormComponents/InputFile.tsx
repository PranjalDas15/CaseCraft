import React from 'react'
import Error from './Error'
import { Asterisk, LucideIcon, PlusCircle, Upload, X } from 'lucide-react'

interface InputProps {
    name?: string
    id?: string
    type?: string
    label?: string
    icon: LucideIcon
    required?: boolean,
    value?: string
    file?: string | null
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
    onRemove?: () => void;
    placeholder?: string
    error?: string
    processing?: boolean
    className?: string
}

function InputFile({ name, id, icon: Icon, file, type, required, label, placeholder, value, error, processing, onChange, onRemove, className }: InputProps) {
    return (
        <div className={`${className} w-full h-fit relative flex flex-col gap-1 `}>
            <label htmlFor={id} className='text-[14px] font-semibold flex items-center gap-1'>
                <p>{label}</p>
                {required && <Asterisk size={14} className='text-danger' />}
            </label>
            <label htmlFor={id} className='flex items-center gap-1'>
                <div className={`relative ${error ? 'bg-danger/20 border-danger/20' : 'bg-input-bg border-border h-[80px] overflow-hidden'} 
                    ${!processing ? 'opacity-100 hover:bg-normal/20' : 'opacity-60 cursor-not-allowed'}
                    flex items-center justify-between gap-3 p-3 rounded-xl  w-full
                    border-2 min-w-[200px] outline-none focus:border-normal/50`}>
                    <div className={`p-3 text-white card ${error ? 'bg-danger' : 'bg-normal'}`}>
                        <Upload className={`${file && 'hidden'}`} />
                        <Icon className={`${!file && 'hidden'} ${processing && 'opacity-60 pointer-events-none'} `} />
                    </div>
                    <div className='w-full  overflow-hidden'>
                        <div className='flex items-start h-full'>
                            <p className='text-start font-semibold text-[16px] text-nowrap'>{file ? file : 'Upload File'}</p>
                        </div>
                        {!file && <p className='text-[10px] text-text-secondary'>Up to 300 kB per file in PDF format</p>}
                    </div>
                    {file && <button onClick={onRemove} className='p-3 hover:text-danger rounded-xl cursor-pointer transition-all transition-setting-1'>
                        <X />
                    </button>}
                </div>
                <input
                    disabled={processing}
                    value={value ?? ''}
                    onChange={onChange}
                    type={type} name={name}
                    id={id}
                    placeholder={placeholder}
                    className='sr-only' />
            </label>
            <div className='min-h-[20px]'>
                {error && <Error error={error} />}
            </div>
        </div>
    )
}

export default InputFile