import { LucideIcon } from 'lucide-react'

interface FormHeadingProps {
    head: string
    body?: string
    icon?: LucideIcon
    classname?: string
}

const FormHeading = ({ head, body, icon: Icon, classname }: FormHeadingProps) => {
    return (
        <div className={`${classname} flex items-center gap-3 py-2`}>
            {Icon && (
                <div className='p-2 bg-normal/20 rounded-xl'>
                    <Icon className='text-normal' />
                </div>
            )}
            <div>
                <h2 className={`${Icon ? 'text-[18px]' : 'text-[16px]'} font-semibold`}>{head}</h2>
                <p className='text-text-secondary text-[14px]'>{body}</p>
            </div>
        </div>
    )
}

export default FormHeading