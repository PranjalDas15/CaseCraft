import { BaseSalary, JobTitle, Salary } from '@/types/types'
import React, { SelectHTMLAttributes, useEffect } from 'react'
import Input from '../../ui/FormComponents/Input'
import Date from '../../ui/FormComponents/Date'
import Select from '../../ui/FormComponents/Select'
import { useForm } from '@inertiajs/react'
import { toast } from 'react-toastify'
import Button from '@/components/ui/Button'
import { UserPlus2 } from 'lucide-react'
import { CURRENCY } from '@/lib/assets'

interface AddEmployeeProps {
    base_salaries: BaseSalary[]
    jobTitles: JobTitle[]
}

const AddEmployee = ({ base_salaries, jobTitles }: AddEmployeeProps) => {
    const { data, errors, processing, clearErrors, setData, post, reset } = useForm({
        first_name: "",
        last_name: "",
        email: "",
        phone: "",
        date_of_birth: "",
        job_title_id: "",
        joining_date: "",
        effective_from: "",
        bs_id: "",
        epf_amount: "",
        insurance_amount: "",
        final_salary: "",
    }
    );

    const BASE_SALARY = Number(base_salaries.find((bs) => bs.job_title_id === data.job_title_id)?.base_salary);
    const OPTIONS = jobTitles.map((job) => ({
        value: job.job_title_id,
        name: job.job_title
    }))

    const onChangeFunction = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;

        if (name === 'job_title_id') {
            const selectedSalary = base_salaries.find(
                (bs) => bs.job_title_id === value
            );

            const baseSalary = Number(selectedSalary?.base_salary ?? 0);

            setData((previousData) => ({
                ...previousData,
                job_title_id: value,
                bs_id: selectedSalary?.bs_id ?? '',
                epf_amount: String(baseSalary * 0.10),
                insurance_amount: String(baseSalary * 0.05),
                final_salary: String(baseSalary * 0.85),
            }));
        } else {
            setData(name as keyof typeof data, value);
        }

        clearErrors(name as keyof typeof data);
    };

    const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault();
        post('/employees', {
            onSuccess: () => {
                toast.success("Employee Added Successfully.")
                reset();
            },
            onError: () => {
                toast.error("Error occured.")
            }
        });
    }

    const SALARY_TABS = [
        {
            label: 'CTC Amount',
            value: BASE_SALARY ? BASE_SALARY : 0,
        },
        {
            label: 'EPF Amount',
            value: Number(data.epf_amount) || 0,
        },
        {
            label: 'Insurance Amount',
            value: Number(data.insurance_amount) || 0,
        },
        {
            label: 'In-hand Salary',
            value: Number(data.final_salary) || 0,
        },
    ];

    return (
        <div className='flex flex-col w-full h-full gap-3'>
            <form onSubmit={handleSubmit} className='relative grid grid-cols-1 md:grid-cols-2 w-full gap-3'>
                <div className='grid grid-cols-2 gap-3 p-4 rounded-xl bg-secondary'>
                    <h2 className='col-span-2 text-[18px] font-semibold'>Personal Details</h2>
                    <Input label='First Name' placeholder='Enter First Name' name='first_name' id='first_name' value={data?.first_name} onChange={onChangeFunction} error={errors?.first_name} />
                    <Input label='Last Name' placeholder='Enter Last Name' name='last_name' id='last_name' value={data?.last_name} onChange={onChangeFunction} error={errors?.last_name} />
                    <Input label='Email' placeholder='Enter valid Email Id' name='email' id='email' value={data?.email} onChange={onChangeFunction} error={errors?.email} />
                    <Input label='Phone' placeholder='Enter Phone Number' name='phone' id='phone' value={data?.phone} onChange={onChangeFunction} error={errors?.phone} />
                    <Date label='Date of Birth' name='date_of_birth' id='date_of_birth' value={data?.date_of_birth} onChange={onChangeFunction} error={errors?.date_of_birth} />
                </div>
                <div className='grid grid-cols-2 gap-4 p-4 rounded-xl bg-secondary'>
                    <h2 className='col-span-2 text-[18px] font-semibold'>Salary Details</h2>
                    <Select label='Job Title' value={data?.job_title_id} name='job_title_id' id='job_title_id' options={OPTIONS} onChange={onChangeFunction} error={errors?.job_title_id} />
                    <Date label='Date of Joining' name='joining_date' id='joining_date' value={data?.joining_date} onChange={onChangeFunction} error={errors?.joining_date} />
                    <Date label='Effective from' name='effective_from' id='effective_from' value={data?.effective_from} onChange={onChangeFunction} error={errors?.joining_date} />
                    <div className='col-span-2 grid grid-cols-4 gap-x-2 text-center'>
                        <h4 className='text-[12px] font-semibold col-span-4 text-start'>
                            Salary Structure
                        </h4>

                        {SALARY_TABS.map((tab) => (
                            <div
                                key={tab.label}
                                className='p-3 bg-primary/20 w-full rounded-xl border border-border'
                            >
                                <h3 className='text-[25px] font-bold'>
                                    {CURRENCY} {tab.value}
                                </h3>
                                <p className='text-[12px]'>{tab.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div className='bg-secondary p-4 rounded-xl'>
                    <Button processing={processing} label='Add Employee' type='submit' icon={UserPlus2} color='bg-normal/10 hover:bg-normal border border-normal/20 hover:border-normal text-normal hover:text-white' width='w-fit' />
                </div>
            </form>
        </div>
    )
}

export default AddEmployee