import { Inventory } from '@/types/types';
import { PieChart } from '@mui/x-charts/PieChart';

function PieChartTab1({ inventory }: { inventory: Inventory[] }) {
    const data = inventory.map((item, index) => ({
        id: index,
        value: item.quantity,
        label: item.product.phone.phone_brand + " " + item.product.phone.model_name
    }))


    const settings = {
        width: 250,
        height: 250,
        hideLegend: true,
    };
    return (
        <div className='row-span-2 col-span-1 p-4 bg-secondary flex flex-col items-center justify-center h-full w-full rounded-xl'>
            <PieChart
                series={[
                    {
                        data,
                        innerRadius: 60,
                        arcLabel: 'value',
                    }
                ]}
                {...settings}
            />
            <p className='py-2 text-lg font-semibold'>Inventory</p>
        </div>
    )
}

export default PieChartTab1