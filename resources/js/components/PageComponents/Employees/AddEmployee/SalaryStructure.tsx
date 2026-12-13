import FormHeading from '@/components/ui/FormComponents/FormHeading'
import { CURRENCY } from '@/lib/assets'
import { BadgeIndianRupee, Calculator, Info, LucideIcon } from 'lucide-react'



const iconColorClasses = {
    normal: 'group-hover:bg-normal group-hover:text-white bg-normal/20',
    warn: 'group-hover:bg-warn group-hover:text-white bg-warn/20',
    success: 'group-hover:bg-success group-hover:text-white bg-success/20',
    violet: 'group-hover:bg-violet-500 group-hover:text-white bg-violet-500/20',
};

const bgColorClasses = {
    normal: 'text-normal border-normal/70 hover:bg-normal/20',
    warn: 'text-warn border-warn/70 hover:bg-warn/20',
    success: 'text-success border-success/70 hover:bg-success/20',
    violet: 'text-violet-500 border-violet-500/70 hover:bg-violet-500/20',
};

export type SalaryBGColor = keyof typeof bgColorClasses;
export type SalaryIconColor = keyof typeof iconColorClasses;

interface SalaryStructureProps {
    salStructure: {
        label: string
        value: number
        icon: LucideIcon
        text_color: SalaryIconColor
        bg_color: SalaryBGColor
    }[]
}

const SalaryStructure = ({ salStructure }: SalaryStructureProps) => {
    return (
        <div className='flex flex-col justify-between gap-3 h-full'>
            <div className='grid grid-cols-2 gap-3 w-full h-full'>
                {salStructure.map((sal, index) => (
                    <div key={index} className={`${bgColorClasses[sal?.bg_color]} card flex items-center justify-start gap-2 group transition-all transition-setting-1`}>
                        <div className={`p-3 ${iconColorClasses[sal?.text_color]} rounded-xl transition-all transition-setting-1 `}>
                            <sal.icon size={30} />
                        </div>
                        <div>
                            <p className='text-[25px] font-bold'>{CURRENCY} {sal?.value}</p>
                            <h4 className='text-[12px] font-semibold text-text-secondary'>{sal?.label}</h4>
                        </div>
                    </div>
                ))}
            </div>

            <div className='card bg-primary/50 flex flex-col gap-3 px-2'>
                <div className='flex justify-between py-2 px-3 border-b border-border'>
                    <h1 className='text-[18px] font-semibold'>Salary Details</h1>
                    <Info className='text-normal' size={20} />
                </div>
                <div className='text-[15px] flex flex-col gap-3'>
                    <div className='flex justify-between px-3'>
                        <p>{salStructure[0].label}</p>
                        <p className='font-semibold'>{CURRENCY} {salStructure[0].value}</p>
                    </div>
                    <div className='flex justify-between px-3'>
                        <p>{salStructure[1].label} (10%)</p>
                        <p className='font-semibold text-danger'>- {CURRENCY} {salStructure[1].value}</p>
                    </div>
                    <div className='flex justify-between px-3'>
                        <p>{salStructure[2].label} (5%)</p>
                        <p className='font-semibold text-danger'>- {CURRENCY} {salStructure[2].value}</p>
                    </div>

                    <div className='flex justify-between py-1 text-[18px] font-semibold bg-normal/20 px-3 text-normal rounded-full'>
                        <p >{salStructure[3].label}</p>
                        <p className=''>{CURRENCY} {salStructure[3].value}</p>
                    </div>
                </div>
                <div className='flex items-center gap-3 w-full'>
                    <Calculator size={20} className='text-normal' />
                    <div className='w-full italic text-[12px] flex items-center gap-3'>
                        <p>Deduction: 15% of CTC</p>
                        <p>Take Home: 85% of CTC</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SalaryStructure