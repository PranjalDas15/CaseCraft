import { Inventory } from '@/types/tables'
import React from 'react'

interface Props {
    inventory: Inventory
}

const index = ({ inventory }: Props) => {
    console.log("Inventory", inventory)
    return (
        <div>
            <p>{inventory.product_id}</p>
        </div>
    )
}

export default index