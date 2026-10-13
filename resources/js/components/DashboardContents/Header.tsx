import { usePage } from '@inertiajs/react'
import React, { useState } from 'react'

function Header() {
    const url = usePage();
    const newHeader = url.url.slice(1, 2).toUpperCase() + url.url.slice(2);
    return (
        <div className='flex justify-between items-center px-4'>
            <p className='font-extrabold text-[35px]'>{url.url === '/' ? 'Dashboard' : newHeader}</p>
            <div className='border px-2 py-1 rounded-xl text-[12px] cursor-default'>
                Welcome Admin
            </div>
        </div>
    )
}

export default Header