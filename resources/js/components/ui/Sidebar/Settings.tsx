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
            className='relative group flex items-center justify-center w-[50px] h-[50px] rounded-xl border border-slate-800/20 dark:border-slate-200/20 hover:shadow-[0_2px_16px_rgba(0,0,0,0.25)] dark:hover:shadow-[0_2px_16px_rgba(255,255,255,0.25)] transition-shadow transition-setting-2 bg-sky-200 dark:bg-slate-800 '>
            <SettingsIcon onClick={() => setIsOpen(!isOpen)} className='w-full h-full p-3 cursor-pointer' />
            <div className={`absolute bottom-[calc(100%+4px)] left-0 w-[200px]  backdrop-blur-[5px] flex flex-col items-center border border-black/20 dark:border-white/20 p-2 bg-white/50 dark:bg-black/80 rounded-t-xl rounded-br-xl origin-bottom ${isOpen ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-1 opacity-0'} transition-all transition-setting-2 overflow-hidden z-999`}>
                {settingItemList.map((item, index) => (
                    <button key={index} className={` w-full py-2 rounded-xl font-semibold ${item.name === 'Log Out' ? 'hover:bg-red-500/20' : 'hover:bg-black/20 dark:hover:bg-white/20'} transition-all transition-setting-2 cursor-pointer`}>
                        {item.name}
                    </button>
                ))}
            </div>
        </div>
    )
}

export default Settings