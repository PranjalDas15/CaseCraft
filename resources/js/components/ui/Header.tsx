import { usePage } from '@inertiajs/react'

function Header() {
    const url = usePage();
    const headerQuery = (url.url.slice(1, 2).toUpperCase() + url.url.slice(2)).split('?')[0];
    const header = headerQuery.split('/')[0]
    return (
        <div className='bg-secondary rounded-xl flex justify-between items-center px-4 py-2'>
            <p className='font-extrabold text-[35px]'>{url.url === '/' ? 'Dashboard' : header}</p>
            <div className='border px-2 py-1 rounded-xl text-[12px] cursor-default'>
                Welcome Admin
            </div>
        </div>
    )
}

export default Header