import { BaseSalary, JobTitle, Salary } from '@/types/types'
import React, { SelectHTMLAttributes, useEffect } from 'react'
import Input from '../../ui/FormComponents/Input'
import Date from '../../ui/FormComponents/Date'
import Select from '../../ui/FormComponents/Select'
import { router, useForm } from '@inertiajs/react'
import { toast } from 'react-toastify'
import Button from '@/components/ui/Button'
import { BadgeIndianRupee, BriefcaseBusiness, CalendarCheck, CalendarClock, CalendarDays, Coins, Layers, Mail, Phone, ShieldCheck, Umbrella, User, UserPlus2, UserRound, Wallet, X } from 'lucide-react'
import { CURRENCY } from '@/lib/assets'
import FormHeading from '@/components/ui/FormComponents/FormHeading'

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
            icon: BadgeIndianRupee,
            text_color: 'text-normal',
            bg_color: 'bg-normal/20 border-normal/50'
        },
        {
            label: 'EPF Amount',
            value: Number(data.epf_amount) || 0,
            icon: ShieldCheck,
            text_color: 'text-success',
            bg_color: 'bg-success/20 border-success/50'
        },
        {
            label: 'Insurance Amount',
            value: Number(data.insurance_amount) || 0,
            icon: Umbrella,
            text_color: 'text-purple-500',
            bg_color: 'bg-purple-500/20 border-purple-500/50'
        },
        {
            label: 'In-hand Salary',
            value: Number(data.final_salary) || 0,
            icon: Wallet,
            text_color: 'text-warn',
            bg_color: 'bg-warn/20 border-warn/50'
        },
    ];

    return (
        <div className='flex flex-col w-full h-full gap-3'>
            <form onSubmit={handleSubmit} className='w-full h-full relative flex flex-col gap-3'>
                <div className='flex gap-3'>
                    <div className='w-full h-full p-4 rounded-xl bg-secondary border border-border space-y-3'>
                        <FormHeading head='Personal Details' body='Basic information about the employee.' icon={User} />
                        <div className='grid grid-cols-2 gap-3'>
                            <Input label='First Name' icon={UserRound} processing={processing} required placeholder='Enter First Name' name='first_name' id='first_name' value={data?.first_name} onChange={onChangeFunction} error={errors?.first_name} />
                            <Input label='Last Name' icon={UserRound} processing={processing} required placeholder='Enter Last Name' name='last_name' id='last_name' value={data?.last_name} onChange={onChangeFunction} error={errors?.last_name} />
                            <Input label='Email' icon={Mail} processing={processing} required placeholder='Enter valid Email Id' name='email' id='email' value={data?.email} onChange={onChangeFunction} error={errors?.email} />
                            <Input label='Phone' icon={Phone} processing={processing} required placeholder='Enter Phone Number' name='phone' id='phone' value={data?.phone} onChange={onChangeFunction} error={errors?.phone} />
                            <Date label='Date of Birth' icon={CalendarDays} processing={processing} required name='date_of_birth' id='date_of_birth' value={data?.date_of_birth} onChange={onChangeFunction} error={errors?.date_of_birth} />
                        </div>
                    </div>
                    <div className='w-full h-full gap-3 p-4 rounded-xl bg-secondary border border-border space-y-3'>
                        <FormHeading head='Salary Details' body='Job, joining and salary configuration.' icon={Coins} />
                        <div className='grid grid-cols-2 gap-3'>
                            <Select label='Job Title' icon={BriefcaseBusiness} processing={processing} required value={data?.job_title_id} name='job_title_id' id='job_title_id' options={OPTIONS} onChange={onChangeFunction} error={errors?.job_title_id} />
                            <Date label='Date of Joining' icon={CalendarCheck} processing={processing} required name='joining_date' id='joining_date' value={data?.joining_date} onChange={onChangeFunction} error={errors?.joining_date} />
                            <Date label='Effective from' icon={CalendarClock} processing={processing} required name='effective_from' id='effective_from' value={data?.effective_from} onChange={onChangeFunction} error={errors?.effective_from} />
                        </div>
                        <div className='space-y-3'>
                            <FormHeading head='Salary Structure' body='Configured compensation details about this employee.' icon={Layers} />
                            <div className='w-full flex flex-wrap gap-2 text-center'>
                                {SALARY_TABS.map((tab) => (
                                    <div
                                        key={tab.label}
                                        className={`grow basis-[160px] p-3 ${tab.bg_color} w-full rounded-xl border flex gap-2 items-center`}
                                    >

                                        <div className='h-full'>
                                            <tab.icon size={30} className={tab.text_color} />
                                        </div>
                                        <div>
                                            <h3 className='text-[25px] font-bold'>
                                                {CURRENCY} {tab.value}
                                            </h3>
                                            <p className='text-[12px]'>{tab.label}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
                <div className='row-span-1 col-span-2 bg-secondary p-4 rounded-xl  border border-border flex justify-end items-center gap-3'>
                    <Button label='Cancel' color='bg-normal/20 border border-normal text-text-primary hover:text-white' onClickFunc={() => router.visit('/employees')} icon={X} width='w-fit' />
                    <Button processing={processing} color='text-white' label='Add Employee' type='submit' icon={UserPlus2} width='w-fit' />
                </div>
            </form>
        </div>
    )
}

export default AddEmployee