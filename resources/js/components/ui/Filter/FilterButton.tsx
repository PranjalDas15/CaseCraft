import { ChevronDown, Filter, SlidersHorizontal } from 'lucide-react'

interface FilterButtonProps {
    isOpen: boolean
    setIsOpen: (isOpen: boolean) => void;
}

const FilterButton = ({ isOpen, setIsOpen }: FilterButtonProps) => {
    return (
        <button onClick={() => setIsOpen(!isOpen)} className='flex items-center justify-center gap-2 px-4 py-3 rounded-xl cursor-pointer group transition-all transition-setting-1 group'>
            <SlidersHorizontal size={20} className='transition-all transition-setting-1 group-hover:text-normal' />
            <p className='font-semibold'>Filter</p>
            <ChevronDown size={15} className={`${isOpen ? 'rotate-180' : 'rotate-0'} transition-all transition-setting-1`} />
        </button>
    )
}

export default FilterButton