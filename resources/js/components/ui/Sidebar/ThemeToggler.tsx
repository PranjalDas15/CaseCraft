import { useTheme } from "@/context/ThemeContext";
import { Moon, Sun } from "lucide-react";


function ThemeToggler() {
    const { theme, toggleTheme } = useTheme();
    return (
        <div className='cursor-pointer transition-shadow transition-setting-2 relative bg-primary flex w-[100px] h-[50px] rounded-xl overflow-hidden border border-border dark:border-slate-200/20'>
            <button onClick={() => { if (theme === 'dark') toggleTheme() }} className={`px-2 py-1 size-[50px] flex items-center justify-center cursor-pointer ${theme === 'light' && 'text-yellow-500'} transform-fill transition-setting-2 group`}><Sun className={`${theme === 'light' && 'fill-current'} transform-all transition-setting-2 group-hover:fill-current group-hover:text-yellow-500 z-10`} /></button>
            <button onClick={() => { if (theme === 'light') toggleTheme() }} className={`px-2 py-1 size-[50px] flex items-center justify-center cursor-pointer group ${theme === 'dark' && 'fill-whiter'}`}><Moon className={`${theme === 'dark' && 'fill-current'} transform-all transition-setting-2 group-hover:fill-current z-10`} /></button>
            <div className={`absolute left-0 top-0 h-full w-1/2 bg-normal ${theme === 'light' ? 'translate-x-0 rounded-l-xl' : 'translate-x-full rounded-r-xl'} transition-all transition-setting-2`} />
        </div>
    )
}

export default ThemeToggler