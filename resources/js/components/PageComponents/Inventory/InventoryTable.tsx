import { CURRENCY } from '@/lib/assets'
import { Inventory } from '@/types/tables'

interface InvTableProps {
    inventory: Inventory[]
}

const InventoryTable = ({ inventory }: InvTableProps) => {

    const tableHead = [
        { label: "S.No", key: null },
        { label: "Product", key: "product" },
        { label: "Cost per piece", key: "cost" },
        { label: "Quantity", key: "quantity" },
        { label: "Valuation", key: "valuation" }, { label: "Ordered By", key: "created_by" },
        { label: "Ordered At", key: "created_at" },
        { label: "Stock", key: "reorder_level" },
    ]


    console.log(inventory)

    return (
        <div className="p-3">
            <table className='w-full min-w-[1100px] rounded-xl bg-table-primary/50 border-collapse overflow-hidden'>

                <thead>
                    <tr className='bg-table-primary'>
                        {tableHead.map((head) => (
                            <th key={head.label} className='py-2 px-2 whitespace-nowrap'>
                                <button className='inline-flex items-center justify-center gap-1 transition-colors transition-setting-1 cursor-pointer'>
                                    {head.label}
                                </button>
                            </th>
                        ))}
                    </tr>
                </thead>

                <tbody className='text-center'>
                    {inventory.map((i, index) => {
                        const productName = [
                            i.product?.phone?.phone_brand,
                            i.product?.phone?.model_name,
                        ].filter(Boolean).join(' ')

                        const fullName = [i.erp_user.employee.first_name, i.erp_user.employee.last_name].filter(Boolean).join(' ');
                        const stock = i.quantity < i.reorder_level ? "Low Stock" : i.quantity === 0 ? "Out of Stock" : "Healthy Stock";
                        const stockColor =
                            stock === "Out of Stock"
                                ? "text-danger"
                                : stock === "Low Stock"
                                    ? "text-warn"
                                    : "text-success";

                        const valuation = i.product.cost_price * i.quantity;
                        return (
                            <tr key={i.inventory_id}>
                                <td>{index + 1}</td>

                                <td className='py-2'>
                                    {productName || 'N/A'}
                                    <br />
                                    {i.product?.product_name ?? 'Unknown Product'}
                                </td>
                                <td>{CURRENCY} {Math.round(i.product.cost_price)}</td>
                                <td>{i.quantity}</td>
                                <td>{CURRENCY} {valuation}</td>
                                <td>{fullName}</td>
                                <td>
                                    {new Date(i.created_at).toLocaleDateString('en-IN')}
                                </td>
                                <td><p className={`${stockColor}`}>{stock}</p></td>
                            </tr>
                        )
                    })}
                </tbody>

            </table>
        </div>
    )
}

export default InventoryTable