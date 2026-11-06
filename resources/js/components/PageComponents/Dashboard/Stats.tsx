import { CURRENCY } from '@/lib/assets';
import { Employees, Inventory, Product } from '@/types/types';
import { BrickWall, Coins, Container, Currency, DollarSign, IndianRupee, Package, TrendingUp, Users } from 'lucide-react';
import React from 'react'

interface StatsProps {
    inventory: Inventory[]
    employees: Employees[]
    products: Product[]
}

interface Props {
    props: StatsProps
}

const Stats = ({ props }: Props) => {
    const TOTALINVITEMS = props.inventory.reduce((total, item) => total + Number(item.quantity ?? 0), 0)
    const TOTALINVVALUE = props.inventory.reduce(
        (total, item) =>
            total +
            Number(item.product?.selling_price ?? 0) * Number(item.quantity ?? 0),
        0
    )

    const detailTab = [
        { data: Math.round(TOTALINVITEMS).toLocaleString('en-IN'), head: "Total Inventory Items", prefix: "", icon: Package, color: 'yellow' },
        { data: Math.round(TOTALINVVALUE).toLocaleString('en-IN'), head: "Total Inventory Value", prefix: CURRENCY, icon: IndianRupee, color: 'green' },
        { data: String(props.employees?.length ?? 0), head: "Total Employees", prefix: "", icon: Users, color: 'red' },
        { data: "4,78,428", head: "Total Profit", prefix: CURRENCY, icon: TrendingUp, color: 'blue' },
    ] as const;

    const textColorSchemes = {
        yellow: 'text-yellow-500',
        green: 'text-green-500',
        red: 'text-red-500',
        blue: 'text-blue-500',
    } as const;

    const bgColorSchemes = {
        yellow: 'bg-warn/20 group-hover:bg-warn group-hover:text-white',
        green: 'bg-success/20 group-hover:bg-success group-hover:text-white',
        red: 'bg-danger/20 group-hover:bg-danger group-hover:text-white',
        blue: 'bg-normal/20 group-hover:bg-normal group-hover:text-white',
    } as const;

    return (
        <div className='w-full h-full grid grid-cols-4 gap-3 p-3 items-center justify-items-center cursor-default'>
            {detailTab.map((tab, index) => (
                <div key={index} className={`w-full h-full flex items-center justify-center gap-5 rounded-xl bg-primary/30 border border-border ${textColorSchemes[tab.color]} group`}>
                    <div className={`p-3 rounded-full ${bgColorSchemes[tab.color]} transition-all transition-setting-1 size-fit`}>
                        <tab.icon />
                    </div>
                    <div>
                        <h2 className='text-[30px] font-semibold'>{tab.prefix}{tab.data}</h2>
                        <p className='text-text-secondary text-[14px]'>{tab.head}</p>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default Stats