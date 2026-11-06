import { Inventory } from '@/types/types';
import { AlertTriangle, CheckCircle2, XCircle, Package } from 'lucide-react';

interface StockHealthProps {
    inventory: Inventory[];
}

const StockHealth = ({ inventory }: StockHealthProps) => {
    const stockHealth = inventory.reduce(
        (acc, item) => {
            if (item.quantity === 0) {
                acc.outOfStock++;
            } else if (item.quantity <= item.reorder_level) {
                acc.lowStock++;
            } else {
                acc.healthy++;
            }

            return acc;
        },
        { healthy: 0, lowStock: 0, outOfStock: 0 }
    );

    const total = inventory.length || 1;

    const healthyPercent = (stockHealth.healthy / total) * 100;
    const lowStockPercent = (stockHealth.lowStock / total) * 100;
    const outOfStockPercent = (stockHealth.outOfStock / total) * 100;

    const stockItems = [
        {
            label: 'Healthy Stock',
            count: stockHealth.healthy,
            percentage: healthyPercent,
            color: 'bg-green-500',
            icon: CheckCircle2,
            textColor: 'text-green-500',
        },
        {
            label: 'Low Stock',
            count: stockHealth.lowStock,
            percentage: lowStockPercent,
            color: 'bg-yellow-500',
            icon: AlertTriangle,
            textColor: 'text-yellow-500',
        },
        {
            label: 'Out of Stock',
            count: stockHealth.outOfStock,
            percentage: outOfStockPercent,
            color: 'bg-danger',
            icon: XCircle,
            textColor: 'text-danger',
        },
    ];

    return (
        <div className="col-span-1 row-span-2 w-full h-full min-h-[300px] bg-secondary border border-border rounded-xl p-4 flex flex-col gap-5">
            <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-text-secondary">
                    Stock Health
                </h2>
            </div>

            {/* Stock distribution bar */}
            <div className="flex flex-col gap-3">
                <div className="flex justify-between items-end">
                    <div>
                        <p className="text-sm text-text-secondary">
                            Total Inventory Items
                        </p>
                        <h3 className="text-3xl font-bold text-text-primary">
                            {inventory.length.toLocaleString('en-IN')}
                        </h3>
                    </div>
                    <span className="text-xs text-text-secondary">
                        Stock Overview
                    </span>
                </div>

                <div className="w-full h-3 flex overflow-hidden rounded-full bg-normal/10">
                    <div
                        className="bg-green-500 transition-all"
                        style={{ width: `${healthyPercent}%` }}
                    />
                    <div
                        className="bg-yellow-500 transition-all"
                        style={{ width: `${lowStockPercent}%` }}
                    />
                    <div
                        className="bg-danger transition-all"
                        style={{ width: `${outOfStockPercent}%` }}
                    />
                </div>
            </div>

            {/* Stock details */}
            <div className="flex flex-col gap-4">
                {stockItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <div
                            key={item.label}
                            className="flex items-center justify-between gap-2"
                        >
                            <div className="flex items-center gap-2 min-w-0">
                                <Icon
                                    size={18}
                                    className={`${item.textColor} shrink-0`}
                                />
                                <span className="text-sm text-text-secondary truncate">
                                    {item.label}
                                </span>
                            </div>

                            <div className="flex items-center gap-3 shrink-0">
                                <span className="text-sm font-semibold text-text-primary">
                                    {item.count}
                                </span>
                                <span className="text-xs text-text-secondary w-12 text-right">
                                    {item.percentage.toFixed(1)}%
                                </span>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Reorder alert */}
            {stockHealth.lowStock + stockHealth.outOfStock > 0 && (
                <div className="mt-auto flex items-center gap-2 rounded-lg bg-danger/10 border border-danger/20 p-3">
                    <AlertTriangle size={18} className="text-danger shrink-0" />
                    <p className="text-xs text-text-secondary">
                        {stockHealth.lowStock + stockHealth.outOfStock} items
                        require stock attention.
                    </p>
                </div>
            )}
        </div>
    );
};

export default StockHealth;