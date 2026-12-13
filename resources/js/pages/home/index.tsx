import LineChartTab from '@/components/PageComponents/Dashboard/LineChartTab'
import Table from '@/components/PageComponents/Dashboard/Table'
import { CURRENCY } from '@/lib/assets'
import { Employees, Inventory, Product } from '@/types/tables'
import PieChart from '@/components/PageComponents/Dashboard/PieChart'
import Stats from '@/components/PageComponents/Dashboard/Stats'
import StockHealth from '@/components/PageComponents/Dashboard/StockHealth'


const index = ({ employees, inventory, products }: { employees: Employees[], inventory: Inventory[], products: Product[] }) => {


    // Product per Brand
    const productQuantityPerBrand = inventory.reduce((acc, item) => {
        const brand = item.product?.phone?.phone_brand ?? 'Unknown';
        acc[brand] = (acc[brand] || 0) + item.quantity;
        return acc;
    }, {} as Record<string, number>);

    // Employee per Department
    const employeesPerDept = employees.reduce((acc, emp) => {
        const dept = emp?.employment?.job_title?.department?.dept_name ?? 'Unknown';

        acc[dept] = (acc[dept] || 0) + 1;

        return acc;
    }, {} as Record<string, number>);

    return (
        <div className="w-full h-full overflow-hidden">
            <div className="w-full h-full grid grid-cols-4 grid-rows-5 gap-3 overflow-y-auto overflow-x-hidden">
                <div className='col-span-3 row-span-1 bg-secondary border border-border rounded-xl'>
                    <Stats props={{ products: products, inventory: inventory, employees: employees }} />
                </div>
                <div className='bg-secondary w-full h-full border border-border row-span-5 rounded-xl'>

                </div>
                <div className='w-full h-full row-span-2 col-span-3 flex items-center justify-evenly gap-3'>
                    <PieChart label={Object.keys(employeesPerDept)} pieData={Object.values(employeesPerDept)} title='Deparment wise Employees' display={true} />
                    <PieChart label={Object.keys(productQuantityPerBrand)} pieData={Object.values(productQuantityPerBrand)} title='Product Distribution' display={true} />
                </div>
                <LineChartTab />
                <StockHealth inventory={inventory} />
            </div>
        </div>
    )
}


export default index