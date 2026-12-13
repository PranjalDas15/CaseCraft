import BlankData from '@/components/ui/BlankData'
import FormHeading from '@/components/ui/FormComponents/FormHeading'
import { formatedValue, getAmount, getHiddenValue } from '@/lib/actions/utils'
import { Employees, Salary } from '@/types/tables'
import { Eye, EyeOff, HeartPulse, Landmark, Shield, Wallet, Wallet2 } from 'lucide-react'
import { useState } from 'react'
import SalaryDetails from './SalaryDetails'
import { useEmployee } from '@/context/EmployeeContext'
type HiddenField = 'account_number' | 'pan_number';
const BankAndSalary = () => {
    const { employee } = useEmployee();
    const [salaryIncrementData, setSalaryIncrementData] = useState<boolean>(false);

    const handleSalaryIncrementData = () => {
        setSalaryIncrementData(!salaryIncrementData);
    }
    const [hiddenFields, setHiddenFields] = useState<Record<HiddenField, boolean>>({
        account_number: true,
        pan_number: true,
    });
    const INFORMATION: {
        head: string;
        data: string;
        field: HiddenField | null;
    }[] = [
            { head: "Account Holder Name", data: formatedValue(employee?.banking?.account_holder_name), field: null },
            { head: "Bank Name", data: formatedValue(employee?.banking?.bank_name), field: null },
            { head: "Branch Name", data: formatedValue(employee?.banking?.branch_name), field: null },
            { head: "Account Number", data: formatedValue(employee?.banking?.account_number), field: "account_number" as const },
            { head: "IFSC Code", data: formatedValue(employee?.banking?.ifsc_code), field: null },
            { head: "Pan Number", data: formatedValue(employee?.documents?.pan_number), field: "pan_number" },
        ];

    return (
        <div className='col-span-4 rounded-xl w-full h-full flex flex-col gap-3'>
            <div className={`${!salaryIncrementData ? 'h-full' : 'h-0 opacity-0 -mt-9 pointer-events-none'} card origin-top w-full transition-all transition-setting-1`}>
                <FormHeading head='Bank Account Information' icon={Landmark} />
                <div className='w-full flex items-center justify-evenly gap-4 p-4'>
                    <div className='w-full text-[14px] xl:text-[16px]'>
                        {INFORMATION.map((i, index) => (
                            <div
                                key={index}
                                className={`flex py-2 border-b border-border`}
                            >
                                <h3 className='min-w-[180px] xl:min-w-[250px] font-semibold'>
                                    {i.head}
                                </h3>

                                <div className='flex gap-2 justify-between'>
                                    <p className='min-w-[120px] lg:min-w-[250px] text-wrap'>
                                        {!i.data
                                            ? <BlankData text={i.head} />
                                            : i.field && hiddenFields[i.field]
                                                ? getHiddenValue(i.data)
                                                : i.data
                                        }
                                    </p>

                                    {i.field && i.data && i.data !== '' && (
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setHiddenFields(prev => ({
                                                    ...prev,
                                                    [i.field!]: !prev[i.field!],
                                                }))
                                            }
                                        >
                                            {hiddenFields[i.field]
                                                ? <EyeOff className='size-[20px]' />
                                                : <Eye className='size-[20px]' />
                                            }
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className='hidden 2xl:flex flex-col items-center justify-between p-3 size-[220px] bg-normal/10 rounded-xl aspect-square'>
                        <Landmark className='size-[120px] text-normal' />
                        <div className='text-center'>
                            <p className='text-[18px] font-bold'>{employee?.banking?.bank_name ? employee?.banking?.bank_name : <BlankData text='Bank Name' />}</p>
                            <p className='font-semibold text-[14px]'>{employee?.banking?.branch_name ? employee?.banking?.branch_name : <BlankData text='Branch Name' />}</p>
                        </div>
                    </div>
                </div>
            </div>
            <SalaryDetails salaryIncrementData={salaryIncrementData} handleSalaryIncrementData={handleSalaryIncrementData} />
        </div>
    )
}

export default BankAndSalary;