import { Loader, Loader2, Ticket } from "lucide-react"
import { ReactNode, useState } from "react"

interface ButtonProps {
    display: ReactNode
    processing?: boolean
}

function Button({ display, processing }: ButtonProps) {

    return (
        <button
            type="submit"
            disabled={processing}
            className="px-2 p-1 bg-sky-200 hover:bg-sky-300
                dark:bg-slate-600 dark:hover:bg-slate-500
                rounded-full size-[50px] flex items-center
                justify-center hover:drop-shadow-lg transition-all
                cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
            {processing ? (
                <Loader2 className="animate-spin" />
            ) : (
                display
            )}
        </button>
    )
}

export default Button