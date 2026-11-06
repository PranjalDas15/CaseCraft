import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend,
    Title,
    Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend,
    Title,
    Filler
);

const LineChartTab = () => {
    const data = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        datasets: [
            {
                label: 'Revenue',
                data: [12000, 19000, 15000, 25000, 22000, 30000, 28000, 35000, 32000, 42000, 39000, 48000],
                borderColor: '#3B82F6',
                backgroundColor: 'rgba(59, 130, 246, 0.15)',
                borderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 6,
                pointBackgroundColor: '#3B82F6',
                tension: 0.4,
                fill: true,
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: true,
                position: 'top' as const,
                align: 'end' as const,
                labels: {
                    color: '#9CA3AF',
                    usePointStyle: true,
                },
            },
            title: {
                display: true,
                text: 'Monthly Revenue',
                align: 'start' as const,
                color: '#9CA3AF',
                font: {
                    size: 20,
                },
                padding: {
                    bottom: 20,
                },
            },
        },
        scales: {
            x: {
                grid: {
                    display: false,
                },
                ticks: {
                    color: '#9CA3AF',
                },
            },
            y: {
                beginAtZero: true,
                grid: {
                    color: 'rgba(156, 163, 175, 0.15)',
                },
                ticks: {
                    color: '#9CA3AF',
                    callback: (value: string | number) => `₹${Number(value).toLocaleString('en-IN')}`,
                },
            },
        },
    };

    return (
        <div className="w-full h-full min-h-[300px] bg-secondary col-span-2 row-span-2 border border-border rounded-xl p-4">
            <Line data={data} options={options} />
        </div>
    );
};

export default LineChartTab;