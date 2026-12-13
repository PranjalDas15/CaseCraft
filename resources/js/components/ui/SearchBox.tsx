import { Search } from "lucide-react";

interface SearchProps {
    searchTerm: string
    onSearchChange: (value: string) => void
    placeholder: string

}

const SearchBox = ({ searchTerm, placeholder, onSearchChange }: SearchProps) => {
    return (
        <div className="flex items-center">
            <input
                type="text"
                name="search"
                id="search"
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={placeholder}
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
    )
}

export default SearchBox