import { Plus, Search } from 'lucide-react';
import { router } from '@inertiajs/react';

interface Props {
    searchTerm: string;
    onSearchChange: (value: string) => void;
}

function UtilityBar({ searchTerm, onSearchChange }: Props) {
    return (
        <div className="flex justify-between p-4 bg-secondary rounded-xl">
            <div className="flex items-center">
                <input
                    type="text"
                    name="search"
                    id="search"
                    value={searchTerm}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search by ID, name, department..."
                    className="bg-primary h-[50px] w-[500px] max-w-full rounded-l-xl outline-none px-4 py-2"
                />

                <button
                    type="button"
                    aria-label="Search employees"
                    className="place-content-center p-2 size-[50px] rounded-r-xl bg-primary"
                >
                    <Search />
                </button>
            </div>

            <button
                type="button"
                onClick={() => router.visit('/employees/add_employee')}
                className="flex justify-center items-center gap-2 px-2 h-[50px] rounded-xl bg-primary hover:bg-red-500 hover:text-white font-semibold transition-all transition-setting-1 cursor-pointer"
            >
                <Plus size={15} />
                <p>Add Employee</p>
            </button>
        </div>
    );
}

export default UtilityBar;