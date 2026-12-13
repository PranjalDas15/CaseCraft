import { Employees, Inventory } from '@/types/tables'
import React from 'react'

const Table = ({ employees, inventory }: { employees: Employees[], inventory: Inventory[] }) => {
    return (
        <div className='col-span-1 row-span-5 bg-secondary border border-border rounded-xl'>
            {inventory.map((inv) => (
                <div key={inv.inventory_id}>
                    <p>{inv.product.selling_price}</p>
                </div>
            ))}
        </div>
    )
}

export default Table