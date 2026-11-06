import { Inventory, Product } from '@/types/types';
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
    Title,
} from 'chart.js';

import { Pie } from 'react-chartjs-2';

ChartJS.register(
    ArcElement,
    Tooltip,
    Legend,
    Title
);

interface ChartProps {
    label: string[],
    pieData: number[],
    display: boolean,
    title: string
}

const PieChart = ({ label, pieData, display, title }: ChartProps) => {
    const data = {
        labels: label,
        datasets: [
            {
                data: pieData,
                backgroundColor: [
                    '#8B00FF', // Violet
                    '#4B0082', // Indigo
                    '#0000FF', // Blue
                    '#00BFFF', // Light Blue
                    '#00FFFF', // Cyan
                    '#00FF00', // Green
                    '#ADFF2F', // Yellow-Green
                    '#FFFF00', // Yellow
                    '#FF7F00', // Orange
                    '#FF0000', // Red
                ],
                borderColor: 'transparent',
                hoverOffset: 15,
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            chart: {
                position: 'left' as const,
            },
            legend: {
                display: display,
                position: 'left' as const,
                align: 'center' as const,
                labels: {
                    color: '#9CA3AF',
                    padding: 10,
                    usePointStyle: true,
                    pointStyle: 'circle' as const
                },
            },
            title: {
                display: true,
                position: 'top' as const,
                align: 'start' as const,
                padding: {
                    top: 0,
                    bottom: 20,
                },
                text: title,
                color: '#9CA3AF',
                font: {
                    size: 20,
                },
            },
        },
    };

    return (
        <div className='row-span-2 w-full h-full min-h-[300px] bg-secondary border border-border rounded-xl p-4'>
            <Pie data={data} options={options} className='p-2' />
        </div>
    );
};

export default PieChart;
