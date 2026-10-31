import { LineChart } from '@mui/x-charts/LineChart';
import Box from '@mui/material/Box';

const LineChartTab = () => {
    const margin = { right: 24 };
    const uData = [4000, 3000, 2000, 2780, 1890, 2390, 3490];
    const pData = [2400, 1398, 9800, 3908, 4800, 3800, 4300];
    const xLabels = [
        'Page A',
        'Page B',
        'Page C',
        'Page D',
        'Page E',
        'Page F',
        'Page G',
    ];
    return (
        <div className='w-full h-full flex flex-col items-center row-span-2 col-span-2 p-4 gap-2 bg-secondary text-white rounded-xl'>
            <div className='w-full h-[90%] bg-white dark:bg-slate-100/90 rounded-xl'>
                <Box sx={{ width: '100%', height: 300 }}>
                    <LineChart
                        series={[
                            { data: pData, label: 'pv' },
                            { data: uData, label: 'uv' },
                        ]}
                        xAxis={[{ scaleType: 'point', data: xLabels, height: 58 }]}
                        yAxis={[{ width: 50 }]}
                        margin={margin}
                    />
                </Box>

            </div>
            <p className='h-[10%] text-text-primary font-semibold text-lg'>Sales</p>
        </div>
    )
}

export default LineChartTab