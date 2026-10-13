import DetailTab from '@/components/DashboardContents/DetailTab'
import Header from '@/components/DashboardContents/Header'
import LineChartTab from '@/components/DashboardContents/LineChartTab'
import PieChartTab1 from '@/components/DashboardContents/PieChartTab1'
import Table from '@/components/DashboardContents/Table'
import { Employees, Inventory, Product } from '@/types/types'


function index({ employees, inventory, products }: { employees: Employees[], inventory: Inventory[], products: Product[] }) {
    const detailTab = [
        { data: "5444", head: "Total Inventory Items" },
        { data: "$4555884", head: "Total Inventory Value" },
        { data: "89", head: "Total Employees" },
        { data: "$5478428", head: "Total Profit" },

    ]

    return (
        <div className="flex flex-col h-full w-full">
            <Header />

            <div className="grid grid-cols-4 grid-rows-5 flex-1 min-h-0 gap-4">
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