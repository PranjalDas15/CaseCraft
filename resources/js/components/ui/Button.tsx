import { Loader, type LucideIcon } from 'lucide-react'

interface ButtonProps {
    type?: "submit" | "reset" | "button"
    label: string
    onClickFunc?: () => void
    icon?: LucideIcon
    color?: string
    processing?: boolean
    width?: string
    icon_size?: number
    disabled?: boolean
}

const Button = ({ label, icon_size, onClickFunc, icon: Icon, type, processing, color, width, disabled }: ButtonProps) => {
    return (
        <button type={type ? type : 'button'} onClick={onClickFunc} disabled={disabled}
            className={`rounded-xl flex items-center justify-center gap-2 px-4 py-3 font-semibold 
                ${color} bg-normal hover:bg-normal-hover active:bg-normal-clicked border border-normal 
                ${width} transition-all transition-setting-1 cursor-pointer group
                ${disabled && 'opacity-50 pointer-events-none'}`}>
            {processing ? <Loader size={icon_size ? icon_size : 25} className='animate-spin ' /> : Icon && <Icon size={icon_size ? icon_size : 18} />}
            <p className='text-[14px] sm:text-[16px] transition-text transition-setting-1'>{label}</p>
        </button>
    )
}

export default Button