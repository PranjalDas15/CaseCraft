import { Loader, type LucideIcon } from 'lucide-react'

interface ButtonProps {
    type?: "submit" | "reset" | "button"
    label: string
    onClickFunc?: () => void
    icon?: LucideIcon
    color?: string
    processing?: boolean
    width?: string
}

const Button = ({ label, onClickFunc, icon: Icon, type, processing, color, width }: ButtonProps) => {
    return (
        <button type={type ? type : 'button'} onClick={onClickFunc} className={` border rounded-xl flex flex-col items-center justify-center gap-2 px-4 py-2 font-semibold ${color} ${width} transition-all transition-setting-1 cursor-pointer group`}>
            {processing ? <Loader size={25} className='animate-spin ' /> : Icon && <Icon size={25} />}
            <p className='text-text-primary group-hover:text-white text-[14px] sm:text-[16px] transition-text transition-setting-1'>{label}</p>
        </button>
    )
}

export default Button