import Error from './Error'
import { Asterisk, LucideIcon } from 'lucide-react'

interface TextAreaProps {
    name?: string
    id?: string
    label?: string
    required?: boolean,
    value?: string
    onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void
    placeholder?: string
    error?: string
    processing?: boolean
    className?: string
    rows?: number
}

function TextArea({ name, id, required, label, placeholder, value, error, processing, onChange, className, rows }: TextAreaProps) {
    return (
        <div className={`${className} relative flex flex-col gap-1`}>
            <label htmlFor={id} className='text-[14px] font-semibold flex items-center gap-1'>
                <p>{label}</p>
                {required && <Asterisk size={14} className='text-danger' />}
            </label>
            <textarea
                spellCheck={false}
                rows={rows ? rows : 4}
                disabled={processing}
                value={value ?? ''}
                onChange={onChange}
                name={name}
                id={id}
                placeholder={placeholder}
                className={`${error ? 'bg-danger/20 border-danger/20' : 'bg-input-bg border-border'} 
                    ${processing && 'opacity-60 cursor-not-allowed'}
                                        p-2 resize-none
                                        rounded-xl
                                        border-2
                                        min-w-[200px] 
                                        outline-none
                                        focus:border-normal/50`} ></textarea>
            <div className='min-h-[20px]'>
                {error && <Error error={error} />}
            </div>
        </div>
    )
}

export default TextArea