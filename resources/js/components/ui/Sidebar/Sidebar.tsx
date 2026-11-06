
import SidebarButton from './SidebarButton'
import { usePage } from '@inertiajs/react'
import Footer from './Footer'
import { assets } from '@/assets/assets'
import {
    Briefcase,
    ChartNoAxesCombined,
    IndianRupee,
    LayoutDashboard,
    Package,
    ShieldIcon,
    ShoppingCart,
    TimerReset,
    Truck,
    User2,
    Users,
    Wallet,
    Wallet2,
    Warehouse,
} from 'lucide-react'

const Sidebar = () => {
    const { url } = usePage()

    const currentUrl = url.split('?')[0]

    const sidebarContent = [
        { title: "Dashboard", href: "/", icon: LayoutDashboard, sub_menu: 'Main' },
        { title: "Employees", href: "/employees", icon: Users, sub_menu: 'Main' },
        { title: "Products", href: "/products", icon: Package, sub_menu: 'Main' },
        { title: "Inventory", href: "/inventory", icon: Warehouse, sub_menu: 'Main' },
        { title: "Suppliers & Purchases", href: "/suppliers_and_purchases", icon: Truck, sub_menu: 'Main' },
        { title: "Sales & Orders", href: "/sales_and_orders", icon: ShoppingCart, sub_menu: 'Main' },
        { title: "Finance & Payroll", href: "/finance_and_payroll", icon: Wallet, sub_menu: 'Finance and Analytics' },
        { title: "Reports", href: "/reports", icon: ChartNoAxesCombined, sub_menu: 'Finance and Analytics' },
        { title: "Roles & Permissions", href: "/roles_and_permissions", icon: ShieldIcon, sub_menu: 'Administration' },
        { title: "Activity Logs", href: "/activity_logs", icon: TimerReset, sub_menu: 'Administration' },
    ];

    const groupedSidebarContent = sidebarContent.reduce((acc, item) => {
        if (!acc[item.sub_menu]) {
            acc[item.sub_menu] = [];
        }

        acc[item.sub_menu].push(item);

        return acc;
    }, {} as Record<string, typeof sidebarContent>);

    return (
        <aside className='hidden lg:block w-[260px] xl:w-[280px] 2xl:w-[300px] h-screen shrink-0 p-3'>

            <div className='w-full h-full rounded-xl bg-secondary border border-border text-text-primary flex flex-col overflow-hidden'>

                {/* Logo */}
                <div className='h-[110px] shrink-0 flex items-center justify-center px-6 border-b border-border/60'>
                    <img
                        src={assets.logo}
                        alt="CaseCraft"
                        className='max-w-[180px] max-h-[65px] object-contain dark:hidden'
                    />
                    <img
                        src={assets.logo_dark}
                        alt="CaseCraft"
                        className='max-w-[180px] max-h-[65px] object-contain hidden dark:block'
                    />
                </div>

                {/* Navigation */}
                <div className="flex-1 min-h-0 flex flex-col px-3 py-6 gap-6 overflow-y-auto">

                    {Object.entries(groupedSidebarContent).map(([menu, items]) => (
                        <nav key={menu} className="flex flex-col gap-2">

                            <h3 className="px-3 mb-1 text-[11px] font-semibold uppercase tracking-wider text-text-secondary">
                                {menu}
                            </h3>

                            {items.map((button) => {
                                const isActive = button.href === '/'
                                    ? currentUrl === '/'
                                    : currentUrl === button.href || currentUrl.startsWith(`${button.href}/`);

                                return (
                                    <div
                                        key={button.href}
                                        className={`rounded-xl border transition-all duration-200 ${isActive
                                            ? 'bg-normal border-normal text-white'
                                            : 'border-transparent hover:border-normal/40 hover:bg-normal/10'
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
                                );
                            })}

                        </nav>
                    ))}

                </div>
                {/* Footer */}
                < div className='shrink-0 p-3 border-t border-border/60 flex flex-col items-center gap-4' >
                    <div className='w-full flex justify-center'>
                        <Footer />
                    </div>

                    <p className='text-[11px] text-center text-text-secondary'>
                        © 2026 CaseCraft. All Rights Reserved.
                    </p>
                </div >

            </div >
        </aside >
    )
}

export default Sidebar