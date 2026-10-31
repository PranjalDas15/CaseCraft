import SidebarButton from './SidebarButton'
import { usePage } from '@inertiajs/react'
import Footer from './Footer';
import { assets } from '@/assets/assets';
import { Book, ChartNoAxesCombined, LayoutDashboard, Package, Users } from 'lucide-react';

const Sidebar = () => {
    const { url } = usePage();

    const sidebarContent = [
        { title: "Dashboard", href: "/", icon: LayoutDashboard },
        { title: "Inventory", href: "/inventory", icon: Package },
        { title: "Employees", href: "/employees", icon: Users },
        { title: "Report", href: "/report", icon: ChartNoAxesCombined },
    ]


    return (
        <div className='hidden lg:block w-[300px] h-screen p-3'>
            <div className='w-full h-full rounded-xl bg-secondary border border-border text-text-primary space-y-2'>
                <div className='w-full h-[10%] flex items-center justify-center'>
                    <img src={assets.logo} className='object-contain dark:hidden' />
                    <img src={assets.logo_dark} className='object-contain hidden dark:block' />
                </div>
                <div className='w-full h-[80%] flex flex-col text-xl px-3 gap-2'>
                    {sidebarContent.map((button, index) => (
                        <div
                            key={index}
                            className={`rounded-xl text-center border ${button.href === '/'
                                ? url === '/'
                                    ? 'bg-normal border-normal'
                                    : 'border-secondary hover:border-normal hover:bg-normal/30 hover:text-white'
                                : url.startsWith(button.href)
                                    ? 'bg-normal border-normal text-white'
                                    : 'border-secondary hover:border-normal hover:bg-normal/30'
                                }`}
                        >
                            <SidebarButton
                                prop={{
                                    title: button.title,
                                    href: button.href,
                                    icon: button.icon
                                }}
                            />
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