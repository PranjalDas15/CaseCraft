import { useEffect, useRef, useState } from 'react';
import { router } from '@inertiajs/react';
import { UserPlus, SlidersHorizontal, LucideIcon } from 'lucide-react';

import Button from '@/components/ui/Button';
import SearchBox from '@/components/ui/SearchBox';

import { FilterGroup } from '@/types/types';
import FilterPanel, { AppliedFilters } from '@/components/ui/Filter/FilterPanel';
import FilterButton from '@/components/ui/Filter/FilterButton';

interface Props {
    utilityName: string;
    searchTerm: string;
    onSearchChange: (value: string) => void;
    filterList: FilterGroup[];
    utilityRoute: string;
    buttonLabel: string;
    buttonIcon?: LucideIcon;
}

const ProductsUtilityBar = ({
    utilityName,
    searchTerm,
    onSearchChange,
    filterList,
    utilityRoute,
    buttonLabel,
    buttonIcon
}: Props) => {
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    useEffect(() => {
        const timeout = setTimeout(() => {
            router.get(
                utilityRoute,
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
            utilityRoute,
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

    const link = buttonLabel.toLocaleLowerCase().split(' ').join('_')

    return (
        <div className="h-[10%] flex justify-between items-center gap-4 p-4 bg-secondary border border-border rounded-xl">
            <SearchBox
                searchTerm={searchTerm}
                placeholder={`Search ${utilityName}`}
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
                    label={buttonLabel}
                    icon={buttonIcon}
                    color="text-white"
                    onClickFunc={() =>
                        router.visit(`/products/${link}`)
                    }
                />
            </div>


        </div>
    );
};

export default ProductsUtilityBar;