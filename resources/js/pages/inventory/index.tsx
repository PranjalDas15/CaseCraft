import Table from '@/components/ui/Table';
import { CURRENCY } from '@/lib/assets';
import { useState } from 'react';
import { router } from '@inertiajs/react';
import InventoryUtilityBar from '@/components/PageComponents/Inventory/InventoryUtilityBar';
import { FilterGroup, InventorySortKey, PaginationLink } from '@/types/types';
import { Inventory, Material, Phone } from '@/types/tables';
import UtilityBar from '@/components/ui/UtitlityBar';
import { PackagePlus } from 'lucide-react';

interface Props {
    phones: string[];
    materials: Material[];
    inventory: {
        data: Inventory[];
        links: PaginationLink[];
        from: number | null;
    };
    filters: {
        search: string | null;
        sort: string;
        direction: 'asc' | 'desc';
    };
}

const Index = ({ inventory, filters, phones, materials }: Props) => {
    const [searchTerm, setSearchTerm] = useState(filters.search ?? '');

    const sort = filters.sort as InventorySortKey;
    const direction = filters.direction;

    const tableHead: {
        label: string;
        key: InventorySortKey | null;
    }[] = [
            { label: 'S.No', key: null },
            { label: 'Product', key: 'product' },
            { label: 'Cost per piece', key: 'cost' },
            { label: 'Quantity', key: 'quantity' },
            { label: 'Valuation', key: 'valuation' },
            { label: 'Ordered By', key: 'created_by' },
            { label: 'Ordered At', key: 'created_at' },
            { label: 'Stock', key: 'reorder_level' },
        ];

    const onClickFunc = (inventory_id: string) => {
        router.visit(`/inventory/${inventory_id}`);
    };

    //Sort

    const handleSort = (key: InventorySortKey) => {
        const nextDirection: 'asc' | 'desc' =
            sort === key && direction === 'asc' ? 'desc' : 'asc';

        router.get(
            '/inventory',
            {
                search: searchTerm || undefined,
                sort: key,
                direction: nextDirection,
                page: 1,
            },
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            }
        );
    };

    //Filter


    const filterList: FilterGroup[] = [
        {
            label: "Brand",
            key: "brand",
            type: "checkbox",
            options: phones.map((brand) => ({
                label: brand,
                value: brand,
            })),
        },
        {
            label: "Stock Status",
            key: "stock_status",
            type: "radio",
            options: [
                { label: "Healthy Stock", value: "healthy" },
                { label: "Low Stock", value: "low" },
                { label: "Out of Stock", value: "out" },
            ],
        },
        {
            label: "Material",
            key: "material",
            type: "checkbox",
            options: materials.map((mat) =>
            ({
                label: mat.material_name,
                value: mat.material_id
            })
            )
        },
        {
            label: "Stock Added Date",
            key: "created_at",
            type: "radio",
            options: [
                { label: "Today", value: "today" },
                { label: "Last 7 Days", value: "7_days" },
                { label: "Last 30 Days", value: "30_days" },
                { label: "Custom Date Range", value: "custom" },
            ],
        },
    ]

    return (
        <div className="relative flex flex-col gap-3 h-full w-full">
            <UtilityBar
                utilityName="Inventory"
                buttonLabel="Add Stock"
                buttonIcon={PackagePlus}
                buttonRoute='/inventory/add_stock'
                utilityRoute="/inventory"
                filterList={filterList}
                onSearchChange={setSearchTerm}
                searchTerm={searchTerm}
            />
            <Table<Inventory, InventorySortKey>
                data={inventory.data}
                links={inventory.links}
                search={filters.search ?? ''}
                sort={sort}
                direction={direction}
                tableHead={tableHead}
                handleSort={handleSort}
                onClickFunc={onClickFunc}
                rowKey={(item) => item.inventory_id}
                emptyMessage="No inventory found."
                renderRow={(item, index) => {
                    const productName = [
                        item.product?.phone?.phone_brand,
                        item.product?.phone?.model_name,
                    ]
                        .filter(Boolean)
                        .join(' ');

                    const employee = item.erp_user?.employee;

                    const fullName = employee
                        ? [
                            employee.first_name,
                            employee.last_name,
                        ]
                            .filter(Boolean)
                            .join(' ')
                        : item.erp_user?.username ?? 'N/A';

                    // Stock status
                    const stock =
                        item.quantity === 0
                            ? 'Out of Stock'
                            : item.quantity <= item.reorder_level
                                ? 'Low Stock'
                                : 'Healthy Stock';

                    const stockColor =
                        stock === 'Out of Stock'
                            ? 'text-danger'
                            : stock === 'Low Stock'
                                ? 'text-warn'
                                : 'text-success';

                    // Cost and valuation
                    const costPerPiece = Number(
                        item.product?.cost_price ?? 0
                    );

                    const valuation = costPerPiece * item.quantity;

                    return (
                        <>
                            <td className="py-2">
                                {(inventory.from ?? 1) + index}
                            </td>

                            <td className="py-2">
                                {productName || 'N/A'}
                                <br />
                                {item.product?.product_name ?? 'Unknown Product'}
                            </td>

                            <td>
                                {CURRENCY}{' '}
                                {costPerPiece.toLocaleString('en-IN')}
                            </td>

                            <td>{item.quantity}</td>

                            <td>
                                {CURRENCY}{' '}
                                {valuation.toLocaleString('en-IN')}
                            </td>

                            <td>{fullName}</td>

                            <td>
                                {item.created_at
                                    ? new Date(
                                        item.created_at
                                    ).toLocaleDateString('en-IN')
                                    : 'N/A'}
                            </td>

                            <td>
                                <p className={stockColor}>{stock}</p>
                            </td>
                        </>
                    );
                }}
            />
        </div>
    );
};

export default Index;