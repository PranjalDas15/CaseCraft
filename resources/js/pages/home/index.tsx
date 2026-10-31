import DetailTab from '@/components/PageComponents/Dashboard/DetailTab'
import LineChartTab from '@/components/PageComponents/Dashboard/LineChartTab'
import PieChartTab1 from '@/components/PageComponents/Dashboard/PieChartTab1'
import Table from '@/components/PageComponents/Dashboard/Table'
import { Employees, Inventory, Product } from '@/types/types'


const index = ({ employees, inventory, products }: { employees: Employees[], inventory: Inventory[], products: Product[] }) => {
    const detailTab = [
        { data: "5444", head: "Total Inventory Items" },
        { data: "$4555884", head: "Total Inventory Value" },
        { data: "89", head: "Total Employees" },
        { data: "$5478428", head: "Total Profit" },

    ]

    return (
        <div className="w-full h-full overflow-hidden">
            <div className="w-full h-full grid grid-cols-4 grid-rows-5 gap-3">
                {detailTab.map((detail, index) => (
                    <DetailTab key={index} detail={detail} />
                ))}
                <PieChartTab1 inventory={inventory} />
                <PieChartTab1 inventory={inventory} />
                <Table employees={employees} />
                <LineChartTab />
            </div>
        </div>
    )
}


export default index