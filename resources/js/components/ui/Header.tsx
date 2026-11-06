import { Employees, Role } from '@/types/types'
import { router, usePage } from '@inertiajs/react'
import { ChevronRight, House } from 'lucide-react'

interface HeaderProps {
    [key: string]: unknown
    auth: {
        user: {
            user_id: string
            username: string
            employee: {
                first_name: string
                last_name: string
            } | null
            role: string | null
        } | null
    }
}

const Header = () => {
    const { url, props } = usePage<HeaderProps>()
    const header = url.split('?')[0].split('/').filter(Boolean)
    const USER = props?.auth.user?.employee?.first_name

    return (
        <div className='min-h-[75px] w-full bg-secondary border border-border rounded-xl flex flex-wrap sm:flex-nowrap justify-between items-center gap-3 px-3 sm:px-5 py-3'>

            {/* Breadcrumbs */}
            <div className='flex items-center gap-2 min-w-0 overflow-x-auto'>

                {/* Home */}
                <button
                    type='button'
                    onClick={() => {
                        if (header.length !== 0) router.visit('/')
                    }}
                    disabled={header.length === 0}
                    className={`shrink-0 flex items-center justify-center p-2 rounded-lg transition-colors ${header.length === 0
                        ? 'bg-normal/15 text-normal cursor-default'
                        : 'text-text-secondary hover:bg-primary hover:text-text-highlight cursor-pointer'
                        }`}
                >
                    <House size={19} />
                </button>

                {header.length === 0 ? (
                    <h1 className='text-xl sm:text-2xl font-bold tracking-tight'>
                        Dashboard
                    </h1>
                ) : (
                    <>
                        <ChevronRight size={16} className='text-text-secondary shrink-0' />

                        {header.map((h, index) => {
                            const head = h
                                .split('_')
                                .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                                .join(' ')

                            const route = '/' + header.slice(0, index + 1).join('/')
                            const isCurrentPage = index === header.length - 1

                            return (
                                <div key={index} className='flex items-center gap-2 shrink-0'>
                                    <button
                                        type='button'
                                        disabled={isCurrentPage}
                                        onClick={() => router.visit(route)}
                                        className={`text-sm sm:text-base font-semibold whitespace-nowrap transition-colors ${isCurrentPage
                                            ? 'text-text-primary cursor-default'
                                            : 'text-text-secondary hover:text-text-highlight cursor-pointer'
                                            }`}
                                    >
                                        {head}
                                    </button>

                                    {index !== header.length - 1 && (
                                        <ChevronRight
                                            size={15}
                                            className='text-text-secondary'
                                        />
                                    )}
                                </div>
                            )
                        })}
                    </>
                )}
            </div>

            {/* Welcome */}
            <div className='shrink-0 flex items-center gap-2 bg-normal/10 border border-normal/30 rounded-xl px-3 sm:px-4 py-2'>
                <div className='w-7 h-7 rounded-full bg-normal/20 flex items-center justify-center'>
                    <span className='text-xs font-bold text-normal'>
                        {USER ? USER.charAt(0) : 'A'}
                    </span>
                </div>

                <div className='flex flex-col'>
                    <span className='text-[10px] text-text-secondary leading-tight'>
                        Welcome back
                    </span>
                    <span className='text-xs sm:text-sm font-semibold leading-tight'>
                        {USER ? USER : 'Admin'}
                    </span>
                </div>
            </div>

        </div>
    )
}

export default Header