import ThemeToggler from './ThemeToggler';
import SidebarButton from './SidebarButton'
import { usePage } from '@inertiajs/react'
import Settings from './Settings';
import Footer from './Footer';
import { assets } from '@/assets/assets';

function Sidebar() {
    const { url } = usePage();

    const sidebarContent = [
        { title: "Dashboard", href: "/" },
        { title: "Inventory", href: "/inventory" },
        { title: "Employees", href: "/employees" },
        { title: "Report", href: "/report" },
    ]


    return (
        <div className='w-[300px] h-screen p-3'>
            <div className='w-full h-full rounded-xl bg-secondary text-text-primary space-y-2 shadow-xl'>
                <div className='w-full h-[10%] flex items-center justify-center'>
                    <img src={assets.logo} className='object-contain dark:hidden' />
                    <img src={assets.logo_dark} className='object-contain hidden dark:block' />
                </div>
                <div className='w-full h-[80%] flex flex-col text-xl px-3 gap-2'>
                    {sidebarContent.map((button, index) => (
                        <div
                            key={index}
                            className={`${button.href === '/'
                                ? url === '/' ? 'bg-primary' : ''
                                : url.startsWith(button.href) ? 'bg-primary' : ''
                                } hover:bg-normal hover:text-white text-center rounded-xl border border-primary`}
                        >
                            <SidebarButton prop={{ title: button.title, href: button.href }} />
                        </div>
                    ))}
                </div>
                <div className='w-full h-[10%] p-2'>
                    <Footer />
                </div>

            </div>
        </div>
    )
}

export default Sidebar