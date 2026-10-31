import React from 'react'
import { SidebarContent } from '@/types/types'
import { router } from '@inertiajs/react'

interface Props {
    prop: SidebarContent
}

function SidebarButton({ prop }: Props) {
    return (
        <button
            className='flex items-center justify-start gap-5 cursor-pointer py-2 px-5 w-full'
            onClick={() => router.visit(prop.href)}>
            <prop.icon size={20} />
            <p className=''>{prop.title}</p>
        </button>
    )
}

export default SidebarButton