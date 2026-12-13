import { Inventory } from '@/types/tables'
import React from 'react'

interface InvStatsProps {
    inventory: Inventory[]
}

const InventoryStats = ({ inventory }: InvStatsProps) => {
    console.log(inventory)
    return (
        <div className='w-full h-1/3 border'>
            { }
        </div>
    )
}

export default InventoryStats