import type { LucideIcon } from 'lucide-react'

interface ButtonProps {
    key?: string
    type?: "submit" | "reset" | "button"
    label: string
    onClickFunc?: () => void
    icon?: LucideIcon
}

const Button = ({ key, label, onClickFunc, icon: Icon, type }: ButtonProps) => {
    return (
        <button type={type ? type : 'button'} key={key} onClick={onClickFunc} className={`border rounded-xl flex items-center justify-center gap-2 px-4 py-2 font-semibold ${label === "Delete" ? "bg-danger/20 hover:bg-danger border-danger" : "bg-primary hover:bg-normal/50 border-normal"} transition-all transition-setting-1 cursor-pointer`}>
            {Icon && <Icon size={15} />}
            {label}
        </button>
    )
}

export default Button