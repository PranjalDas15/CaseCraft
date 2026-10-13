import { Plus, Search } from 'lucide-react'

interface Props {
    setIsOpenState: React.Dispatch<React.SetStateAction<'detail' | 'add employee' | 'edit employee' | null>>
}

function UtilityBar({ setIsOpenState }: Props) {
    return (
        <div className='flex justify-between p-4 bg-secondary rounded-xl'>
            <div className='flex items-center justify-center'>
                <input type="text" name="search" id="search" placeholder='Try searching by id or name' className='bg-table-bg-2 h-[50px] w-[500px] rounded-l-xl outline-none p-2' />
                <button className='place-content-center p-2 size-[50px] rounded-r-xl bg-table-bg-2'>
                    <Search />
                </button>
            </div>

            <button onClick={() => setIsOpenState('add employee')} className='flex justify-center items-center gap-2 px-2 h-[50px] rounded-xl bg-table-bg-2 hover:bg-red-500 hover:text-white font-semibold transition-all transition-setting-1 cursor-pointer'>
                <Plus size={15} />
                <p>Add Employee</p>
            </button>
        </div>
    )
}

export default UtilityBar