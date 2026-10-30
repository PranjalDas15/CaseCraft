import React from 'react'

function BarChart() {
    const phone = [
        'Apple', 'Samsung', 'Google', 'Vivo', 'Oppo', 'One Plus', 'Xiomi', 'iQOO'
    ];
    const chartSetting = {
        xAxis: [
            {
                label: 'rainfall (mm)',
            },
        ],
        height: 400,
        margin: { left: 0 },
    };
    return (
        <div>
            <BarChart
                dataset={phone}
                yAxis={[{ scaleType: 'band', dataKey: 'month' }]}
                series={[{ dataKey: 'seoul', label: 'Seoul rainfall', phone }]}
                layout="horizontal"
                {...chartSetting}
            />
        </div>
    )
}

export default BarChart