import React from 'react'
import { SidebarContent } from '@/types/types'
import { router } from '@inertiajs/react'

interface Props {
    prop: SidebarContent
}

function SidebarButton({ prop }: Props) {
    return (
        <button
            className='cursor-pointer w-full py-4'
            onClick={() => router.visit(prop.href)}>
            {prop.title}
        </button>
    )
}

export default SidebarButton