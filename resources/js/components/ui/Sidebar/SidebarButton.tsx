import React from 'react'
import { SidebarContent } from '@/types/types'
import { Link, router } from '@inertiajs/react'

interface Props {
    prop: SidebarContent
}

function SidebarButton({ prop }: Props) {
    return (
        <Link
            className='flex items-center justify-start gap-5 cursor-pointer py-2 px-3 w-full'
            href={prop.href}
            prefetch
        >
            <prop.icon size={20} />
            <p className=''>{prop.title}</p>
        </Link>
    )
}

export default SidebarButton