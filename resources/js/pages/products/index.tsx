import ProductsUtilityBar from "@/components/PageComponents/Products/ProductsUtilityBar";
import Table from "@/components/ui/Table";
import UtilityBar from "@/components/ui/UtitlityBar";
import { CURRENCY } from "@/lib/assets";
import { Material, Phone, Product } from "@/types/tables";
import { FilterGroup, PaginationLink, ProductsSortKey } from "@/types/types";
import { router } from '@inertiajs/react';
import { PackagePlus, User2Icon, UserPlus } from "lucide-react";
import { useState } from "react";

interface Props {
    phones: string[];
    materials: Material[]
    products: {
        data: Product[];
        links: PaginationLink[];
        from: number | null;
    };
    filters: {
        search: string | null;
        sort: string;
        direction: 'asc' | 'desc';
    }
}

const Index = ({ phones, materials, products, filters }: Props) => {
    const [searchTerm, setSearchTerm] = useState(filters.search ?? '');
    const sort = filters.sort as ProductsSortKey;
    const direction = filters.direction;

    const tableHead: {
        label: string;
        key: ProductsSortKey | null;
    }[] = [
            { label: 'S.No', key: null },
            { label: 'Product', key: 'product' },
            { label: 'Phone', key: 'phone' },
            { label: 'Case Material', key: 'material' },
            { label: 'Color', key: 'color' },
            { label: 'Cost', key: 'cost' },
            { label: 'Selling Price', key: 'selling_price' }
        ];


    const onClickFunc = (product_id: string) => {
        router.visit(`/products/${product_id}`);
    };

    //Sort

    const handleSort = (key: ProductsSortKey) => {
        const nextDirection: 'asc' | 'desc' =
            sort === key && direction === 'asc' ? 'desc' : 'asc';

        router.get(
            '/products',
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
                value: brand
            }))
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
        }
    ]

    return (
        <div className="relative flex flex-col gap-3 h-full w-full overflow-hidden">
            <UtilityBar
                utilityName="Products"
                buttonLabel="Add Product"
                buttonIcon={PackagePlus}
                buttonRoute="/products/add_product"
                utilityRoute="/products"
                filterList={filterList}
                onSearchChange={setSearchTerm}
                searchTerm={searchTerm}
            />
            <Table<Product, ProductsSortKey>
                data={products.data}
                links={products.links}
                search={filters.search ?? ''}
                sort={sort}
                direction={direction}
                tableHead={tableHead}
                handleSort={handleSort}
                onClickFunc={onClickFunc}
                rowKey={(item) => item.product_id}
                emptyMessage="No inventory found."
                renderRow={(item, index) => {

                    return (
                        <>
                            <td className="py-2 px-2">
                                {(products.from ?? 1) + index}
                            </td>

                            <td className="py-2 px-2">
                                {item.product_name}
                            </td>

                            <td className="px-2">
                                {item.phone?.phone_brand} {item?.phone?.model_name}
                            </td>

                            <td className="px-2">
                                {item.material?.material_name}
                            </td>

                            <td className="px-2">
                                {item.color}
                            </td>

                            <td className="px-2">
                                {CURRENCY}{Math.round(item.cost_price)}
                            </td>

                            <td className="px-2">
                                {CURRENCY}{Math.round(item.selling_price)}
                            </td>

                        </>
                    );
                }}
            />
        </div>
    )
}

export default Index