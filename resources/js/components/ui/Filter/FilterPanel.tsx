import { FilterGroup } from '@/types/types';
import { useState } from 'react';
import { SlidersHorizontal, Filter, RotateCcw } from 'lucide-react';
import Button from '../Button';

export interface AppliedFilters {
    [key: string]: string | string[];
}

interface FilterPanelProps {
    isOpen: boolean;
    filterList: FilterGroup[];
    onApply: (filters: AppliedFilters) => void;
}

const FilterPanel = ({
    isOpen,
    filterList,
    onApply,
}: FilterPanelProps) => {
    const [selectedFilters, setSelectedFilters] = useState<
        Record<string, string[]>
    >({});

    const [dateFrom, setDateFrom] = useState('');
    const [dateTo, setDateTo] = useState('');

    const handleFilterChange = (
        key: string,
        value: string,
        type: string,
        checked: boolean
    ) => {
        setSelectedFilters((prev) => {
            const currentValues = prev[key] || [];

            if (type === 'radio') {
                return {
                    ...prev,
                    [key]: [value],
                };
            }

            return {
                ...prev,
                [key]: checked
                    ? [...currentValues, value]
                    : currentValues.filter((item) => item !== value),
            };
        });
    };

    const handleReset = () => {
        setSelectedFilters({});
        setDateFrom('');
        setDateTo('');
        onApply({});
    };

    const handleApply = () => {
        const filters: AppliedFilters = {
            ...selectedFilters,
        };

        if (selectedFilters.created_at?.[0] === 'custom') {
            filters.date_from = dateFrom;
            filters.date_to = dateTo;
        }

        onApply(filters);
    };

    return (
        <div
            className={`absolute top-[12.5%] right-2 w-[500px] max-w-[calc(100vw-1rem)]
                max-h-[700px] bg-secondary border border-border rounded-xl shadow-xl
                flex flex-col overflow-hidden
                ${isOpen
                    ? 'pointer-events-auto translate-x-0'
                    : 'pointer-events-none translate-x-[600px]'
                }
                transition-all transition-setting-1 z-999`}
        >
            {/* Header */}
            <div className="flex items-center gap-3 p-5 border-b border-border">
                <SlidersHorizontal size={20} />

                <h2 className="font-semibold text-text-primary">
                    Filters
                </h2>
            </div>

            {/* Filter Options */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
                {filterList.map((list) => (
                    <div key={list.key} className="space-y-3">
                        <h3 className="text-sm font-semibold text-text-primary">
                            {list.label}
                        </h3>

                        <div className="grid grid-cols-2 gap-3">
                            {list.options?.map((item) => {
                                const checked =
                                    selectedFilters[list.key]?.includes(
                                        item.value
                                    ) ?? false;

                                return (
                                    <label
                                        key={item.value}
                                        htmlFor={`${list.key}-${item.value}`}
                                        className="flex items-center gap-2 text-sm text-text-secondary cursor-pointer"
                                    >
                                        <input
                                            type={
                                                list.type === 'radio'
                                                    ? 'radio'
                                                    : 'checkbox'
                                            }
                                            id={`${list.key}-${item.value}`}
                                            name={list.key}
                                            value={item.value}
                                            checked={checked}
                                            onChange={(e) =>
                                                handleFilterChange(
                                                    list.key,
                                                    item.value,
                                                    list.type,
                                                    e.target.checked
                                                )
                                            }
                                            className="accent-blue-600 size-4 cursor-pointer"
                                        />

                                        {item.label}
                                    </label>
                                );
                            })}
                        </div>

                        {/* Custom date range */}
                        {list.key === 'created_at' &&
                            selectedFilters.created_at?.[0] === 'custom' && (
                                <div className="grid grid-cols-2 gap-3 pt-2">
                                    <div className="flex flex-col gap-2">
                                        <label
                                            htmlFor="date_from"
                                            className="text-xs text-text-secondary"
                                        >
                                            From
                                        </label>

                                        <input
                                            type="date"
                                            id="date_from"
                                            value={dateFrom}
                                            max={dateTo || undefined}
                                            onChange={(e) =>
                                                setDateFrom(e.target.value)
                                            }
                                            className="w-full p-2 rounded-lg border border-border bg-primary text-text-primary outline-none"
                                        />
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <label
                                            htmlFor="date_to"
                                            className="text-xs text-text-secondary"
                                        >
                                            To
                                        </label>

                                        <input
                                            type="date"
                                            id="date_to"
                                            value={dateTo}
                                            min={dateFrom || undefined}
                                            onChange={(e) =>
                                                setDateTo(e.target.value)
                                            }
                                            className="w-full p-2 rounded-lg border border-border bg-primary text-text-primary outline-none"
                                        />
                                    </div>
                                </div>
                            )}
                    </div>
                ))}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between p-5 border-t border-border">
                <Button
                    icon_size={20}
                    label="Reset"
                    icon={RotateCcw}
                    onClickFunc={handleReset}
                    color="border-transparent bg-transparent text-normal hover:bg-transparent hover:text-normal-hover active:text-normal-clicked active:bg-transparent"
                />

                <Button
                    icon_size={20}
                    label="Apply Filters"
                    icon={Filter}
                    onClickFunc={handleApply}
                    color="text-white"
                />
            </div>
        </div>
    );
};

export default FilterPanel;