import { useEffect, useRef, useState } from 'react';
import { router } from '@inertiajs/react';
import { UserPlus, SlidersHorizontal } from 'lucide-react';

import Button from '@/components/ui/Button';
import SearchBox from '@/components/ui/SearchBox';

import { FilterGroup } from '@/types/types';
import FilterPanel, { AppliedFilters } from '@/components/ui/Filter/FilterPanel';
import FilterButton from '@/components/ui/Filter/FilterButton';

interface Props {
    searchTerm: string;
    onSearchChange: (value: string) => void;
    filterList: FilterGroup[];
}

const InventoryUtilityBar = ({
    searchTerm,
    onSearchChange,
    filterList,
}: Props) => {
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    useEffect(() => {
        const timeout = setTimeout(() => {
            router.get(
                '/inventory',
                {
                    search: searchTerm || undefined,
                    page: 1,
                },
                {
                    preserveState: true,
                    preserveScroll: true,
                    replace: true,
                }
            );
        }, 400);

        return () => clearTimeout(timeout);
    }, [searchTerm]);

    const handleApplyFilters = (filters: AppliedFilters) => {
        router.get(
            '/inventory',
            {
                search: searchTerm || undefined,
                ...filters,
                page: 1,
            },
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            }
        );
    };
    const filterRef = useRef<HTMLDivElement>(null);


    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                filterRef.current &&
                !filterRef.current.contains(event.target as Node)
            ) {
                setIsFilterOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <div className="h-[10%] flex justify-between items-center gap-4 p-4 bg-secondary border border-border rounded-xl">
            <SearchBox
                searchTerm={searchTerm}
                placeholder="Search by product, brand, model or ID..."
                onSearchChange={onSearchChange}
            />

            <div ref={filterRef} className="flex items-center gap-3">

                <div>
                    <FilterButton isOpen={isFilterOpen} setIsOpen={setIsFilterOpen} />
                    <FilterPanel
                        isOpen={isFilterOpen}
                        filterList={filterList}
                        onApply={handleApplyFilters}
                    />
                </div>
                <Button
                    label="Add Stock"
                    icon={UserPlus}
                    color="text-white"
                    onClickFunc={() =>
                        router.visit('/inventory/add_stock')
                    }
                />
            </div>


        </div>
    );
};

export default InventoryUtilityBar;