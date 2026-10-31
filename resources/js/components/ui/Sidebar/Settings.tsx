import { SettingsIcon } from 'lucide-react'
import { useState } from 'react'

function Settings() {
    const [isOpen, setIsOpen] = useState(false);
    const settingItemList = [
        { name: 'Profile', href: '#' },
        { name: 'About', href: '#' },
        { name: 'Log Out', href: '#' },
    ]
    return (
        <div
            className={`relative group flex items-center justify-center w-[50px] h-[50px] rounded-xl border border-border hover:text-slate-100 hover:bg-normal ${isOpen ? 'bg-normal text-slate-100' : 'bg-primary'} transition-all transition-setting-1`}>
            <SettingsIcon onClick={() => setIsOpen(!isOpen)} className='w-full h-full p-3 cursor-pointer' />
            <div className={`absolute bottom-[calc(100%+4px)] left-0 w-[200px] text-text-primary bg-secondary flex flex-col items-center border border-border rounded-xl origin-bottom ${isOpen ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-1 opacity-0'} transition-all transition-setting-1 overflow-hidden z-999`}>
                {settingItemList.map((item, index) => (
                    <button key={index} className={` w-full py-2 font-semibold hover:text-slate-100 ${item.name === 'Log Out' ? 'hover:bg-danger' : 'hover:bg-normal'} cursor-pointer`}>
                        {item.name}
                    </button>
                ))}
            </div>
        </div>
    )
}

export default Settings