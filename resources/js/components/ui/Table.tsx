import { ArrowUp, ArrowDown, ArrowUpDown } from 'lucide-react';
import Pagination from './Pagination';

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface Props<TData, TSortKey extends string> {
    data: TData[];
    links: PaginationLink[];
    search: string;
    sort: TSortKey;
    tableHead: {
        label: string;
        key: TSortKey | null;
    }[];
    handleSort: (key: TSortKey) => void;
    onClickFunc: (key: string) => void;
    direction: 'asc' | 'desc';

    rowKey: (row: TData) => string;
    renderRow: (row: TData, index: number) => React.ReactNode;
    emptyMessage?: string;
}

const Table = <TData, TSortKey extends string>({
    data,
    links,
    tableHead,
    sort,
    direction,
    onClickFunc,
    handleSort,
    rowKey,
    renderRow,
    emptyMessage = 'No records found.',
}: Props<TData, TSortKey>) => {
    return (
        <div className="w-full min-w-0 h-[90%] p-3 sm:p-4 overflow-auto flex flex-col justify-between items-center bg-secondary rounded-xl border border-border">
            <div className="w-full min-w-0 flex-1 overflow-x-auto overflow-y-auto">
                <table className="w-full min-w-0 rounded-xl bg-table-primary/50 border-collapse overflow-hidden">
                    <thead>
                        <tr className="bg-table-primary">
                            {tableHead.map((heading) => (
                                <th
                                    key={heading.label}
                                    className="py-2 px-2 whitespace-nowrap"
                                >
                                    {heading.key ? (
                                        <button
                                            type="button"
                                            onClick={() => handleSort(heading.key!)}
                                            className="inline-flex items-center justify-center gap-1 transition-colors transition-setting-1 cursor-pointer"
                                        >
                                            {heading.label}

                                            {sort === heading.key ? (
                                                direction === 'asc' ? (
                                                    <ArrowUp size={15} />
                                                ) : (
                                                    <ArrowDown size={15} />
                                                )
                                            ) : (
                                                <ArrowUpDown
                                                    size={15}
                                                    className="opacity-40"
                                                />
                                            )}
                                        </button>
                                    ) : (
                                        heading.label
                                    )}
                                </th>
                            ))}
                        </tr>
                    </thead>

                    <tbody>
                        {data.length > 0 ? (
                            data.map((row, index) => (
                                <tr
                                    key={rowKey(row)}
                                    onClick={() => onClickFunc(rowKey(row))}
                                    className={`hover:bg-normal hover:text-white text-nowrap ${index !== data.length - 1
                                        ? 'border-b border-border'
                                        : 'border-none'
                                        } rounded-xl overflow-hidden cursor-pointer text-center`}
                                >
                                    {renderRow(row, index)}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td
                                    colSpan={tableHead.length}
                                    className="py-8 text-center text-slate-500"
                                >
                                    {emptyMessage}
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <Pagination links={links} />
        </div>
    );
};

export default Table;