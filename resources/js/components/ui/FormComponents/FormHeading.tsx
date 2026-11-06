import { LucideIcon } from 'lucide-react'

interface FormHeadingProps {
    head: string
    body?: string
    icon: LucideIcon
}

const FormHeading = ({ head, body, icon: Icon }: FormHeadingProps) => {
    return (
        <div className='flex items-center gap-3 py-2'>
            <div className='p-2 bg-normal/20 rounded-xl'>
                <Icon className='text-normal' />
            </div>
            <div>
                <h2 className='text-[18px] font-semibold'>{head}</h2>
                <p className='text-text-secondary text-[14px]'>{body}</p>
            </div>
        </div>
    )
}

export default FormHeading