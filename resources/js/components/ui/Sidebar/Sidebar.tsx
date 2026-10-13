import ThemeToggler from './ThemeToggler';
import SidebarButton from './SidebarButton'
import { usePage } from '@inertiajs/react'
import Settings from './Settings';
import Footer from './Footer';

function Sidebar() {
    const { url } = usePage();

    const sidebarContent = [
        { title: "Dashboard", href: "/" },
        { title: "Inventory", href: "/inventory" },
        { title: "Employees", href: "/employees" },
        { title: "Report", href: "" },
    ]


    return (
        <div className='w-[300px] bg-secondary text-text-primary space-y-2'>
            <div className='w-full h-[10%] border border-black flex items-center justify-center'>
                Logo
            </div>
            <div className='w-full h-[80%] flex flex-col text-xl'>
                {sidebarContent.map((button, index) => (
                    <div key={index} className={`${button.href == url ? 'bg-green-400' : ''} hover:bg-slate-400 text-center`}>
                        <SidebarButton prop={{ title: button.title, href: button.href }} />
                    </div>
                ))}
            </div>
            <div className='w-full h-[10%] p-2'>
                <Footer />
            </div>

        </div>
    )
}

export default Sidebar