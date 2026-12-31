import { Loader, type LucideIcon } from 'lucide-react'

interface ButtonProps {
    type?: "submit" | "reset" | "button"
    label: string
    onClickFunc?: () => void
    icon?: LucideIcon
    color?: "normal" | "warn" | "danger" | "default"
    processing?: boolean
    loading?: boolean
    width?: string
    icon_size?: number
    disabled?: boolean
}

const Button = ({ label, icon_size, onClickFunc, icon: Icon, type, processing, loading, color = "default", width, disabled }: ButtonProps) => {
    const colorVariants = {
        normal: 'bg-normal hover:bg-normal-hover active:bg-normal-clicked border-normal text-white',
        warn: 'bg-yellow-500 hover:bg-yellow-600 active:bg-yellow-700 border-yellow-500 text-white',
        danger: 'bg-red-500 hover:bg-red-600 active:bg-red-700 border-red-500 text-white',
        default: 'bg-secondary hover:bg-normal/10 active:bg-normal/20 border-normal text-text-primary',
    }
    return (
        <button type={type ? type : 'button'} onClick={onClickFunc} disabled={disabled}
            className={`rounded-xl flex items-center justify-center gap-2 px-4 py-3 font-semibold 
                ${processing ? 'opacity-50 pointer-events-none' : 'opacity-100'}
                ${colorVariants[color]} border 
                ${width} transition-all transition-setting-1 cursor-pointer group
                ${disabled && 'opacity-50 pointer-events-none'}`}>
            {loading ? <Loader size={icon_size ? icon_size : 25} className='animate-spin ' /> : Icon && <Icon size={icon_size ? icon_size : 18} />}
            <p className='text-[14px] sm:text-[16px] transition-text transition-setting-1'>{label}</p>
        </button>
    )
}

export default Button