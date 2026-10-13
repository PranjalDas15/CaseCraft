import React from 'react'
import ThemeToggler from './ThemeToggler'
import Settings from './Settings'

function Footer() {
    return (
        <div className='flex justify-center gap-2'>
            <ThemeToggler />
            <Settings />
        </div>
    )
}

export default Footer