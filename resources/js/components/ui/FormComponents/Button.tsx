import { Ticket } from "lucide-react"
import { ReactNode } from "react"

interface ButtonProps {
    display: ReactNode
    clickFunc: (e: React.MouseEvent<HTMLButtonElement>) => void
}

function Button({ display, clickFunc }: ButtonProps) {


    return (
        <button type="submit" onClick={clickFunc} className="px-2 p-1 bg-sky-200 hover:bg-sky-300 dark:bg-slate-600 dark:hover:bg-slate-500 rounded-full size-[50px] flex items-center justify-center hover:drop-shadow-lg transition-all transition-setting-1 cursor-pointer">
            {display}
        </button>
    )
}

export default Button