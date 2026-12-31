import { router, useForm, usePage } from '@inertiajs/react';
import {
    ArrowLeft,
    BadgeIndianRupee,
    BriefcaseBusiness,
    Building2,
    CalendarDays,
    Check,
    IndianRupee,
    Percent,
    RotateCw,
    UserCog,
} from 'lucide-react';

import FormHeading from '@/components/ui/FormComponents/FormHeading';
import Input from '@/components/ui/FormComponents/Input';
import Date from '@/components/ui/FormComponents/Date';
import Select from '@/components/ui/FormComponents/Select';
import TextArea from '@/components/ui/FormComponents/TextArea';
import { EmployeeFormProps } from '@/types/types';
import Button from '@/components/ui/Button';
import { toast } from 'react-toastify';
import UpdateChanges from './UpdateChanges';
import { BaseSalary, Department, Employees, JobTitle } from '@/types/tables';
import { useEmployee } from '@/context/EmployeeContext';



const UpdateSalary = () => {
    const { employee, salary } = useEmployee();
    const { data, errors, processing, setData, clearErrors, patch, reset } = useForm({
        revision_type: "",
        increment_amount: "",
        increment_perc: "",
        bs_id: salary?.bs_id ?? '',
        new_job_title_id: employee?.employment?.job_title_id ?? '',
        effective_from: '',
        remark: '',

        department_id: ''
    });

    const { appData } = usePage<{
        appData:
        {
            departments: Department[],
            jobTitles: JobTitle[],
            baseSalaries: BaseSalary[],
        },
        auth: {
            employee: Employees
        }
    }>().props;

    const REVISION_TYPE = [
        { value: "increment", name: "Salary Increment" },
        { value: "promotion", name: "Promote Employee" },
    ]

    const DEPT_OPTIONS = appData?.departments.map((d) => ({
        value: d.dept_id,
        name: d.dept_name
    }))


    const JOBTITLES_OPTIONS = appData?.jobTitles.filter((j) => j.dept_id === data.department_id && j.job_title_id !== employee?.employment?.job_title_id).map((option) => ({
        value: option.job_title_id,
        name: option.job_title
    }));


    const onChangeFunction = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {

        const { name, value } = e.target;
        const currentCtc = Number(salary?.ctc_amount ?? 0);

        if (name === 'increment_amount') {
            const amount = Number(value);

            setData((prev) => ({
                ...prev,
                increment_amount: value,
                increment_perc: currentCtc > 0
                    ? ((amount / currentCtc) * 100).toFixed(2)
                    : '',
            }));
        } else if (name === 'increment_perc') {
            const percentage = Number(value);

            setData((prev) => ({
                ...prev,
                increment_perc: value,
                increment_amount: ((percentage / 100) * currentCtc).toFixed(2),
            }));
        }
        setData(name as keyof typeof data, value);

        clearErrors(name as keyof typeof data);
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!employee?.emp_id) return;

        patch(`/employees/${employee.emp_id}/update_salary`, {
            preserveScroll: true,
            onSuccess: () => {
                toast.success("Employee Salary Updated Successfully.")
                reset();
            },
            onError: (errors) => {
                if (errors.emp_id) {
                    toast.error(errors.emp_id);
                }
            }

        });
    };
    return (
        <div className="flex h-full w-full">
            <form onSubmit={handleSubmit} className='w-full min-h-0 h-full flex flex-col gap-3 overflow-y-auto'>
                <div className='w-full h-full flex gap-3'>
                    <div className='card w-full flex flex-col gap-3' >
                        <div className='flex w-full border-b border-border'>
                            <FormHeading
                                head='Update Employee Salary'
                                body="Update the employee's CTC, salary structure or designation."
                                icon={BadgeIndianRupee}
                            />
                        </div>
                        <div className='w-full grid grid-cols-2 gap-3'>
                            <Select
                                icon={UserCog}
                                label='Revision Type'
                                options={REVISION_TYPE}
                                value={data?.revision_type}
                                defaultValue='Select Revision Type'
                                customFunc
                                setCustomFunc={(value) => {
                                    setData((prev) => ({
                                        ...prev,
                                        revision_type: value as 'increment' | 'promotion',

                                        ...(value === 'increment' && {
                                            department_id: '',
                                            new_job_title_id: '',
                                            bs_id: salary?.bs_id ?? '',
                                        }),

                                        ...(value === 'promotion' && {
                                            increment_amount: '',
                                            increment_perc: '',
                                            misc_amount: '0',
                                        }),
                                    }));

                                    clearErrors();
                                }}
                                name='revision_type'
                                clearError={clearErrors}
                                error={errors?.revision_type}
                                processing={processing}
                                required
                            />
                            <Date
                                icon={CalendarDays}
                                label='Effective From'
                                id='effective_from'
                                name='effective_from'
                                value={data?.effective_from}
                                onChange={onChangeFunction}
                                error={errors.effective_from}
                                processing={processing}
                                required
                            />

                            <div className={`col-span-2 w-full grid grid-cols-2 gap-3 border border-border rounded-xl p-2`}>
                                <h2 className='text-[18px] font-bold py-2 col-span-2 text-text-secondary'>Employee Promotion</h2>
                                <Select<EmployeeFormProps>
                                    label='Department'
                                    icon={Building2}
                                    processing={processing || data.revision_type !== 'promotion'}
                                    required
                                    defaultValue='Select Department'
                                    value={data?.department_id}
                                    customFunc
                                    setCustomFunc={(value) => {
                                        setData((prev) => ({
                                            ...prev,
                                            department_id: value,
                                            new_job_title_id: "",
                                        }));

                                        clearErrors('department_id');
                                        clearErrors('new_job_title_id');
                                    }}
                                    options={DEPT_OPTIONS}
                                    error={errors.new_job_title_id && 'The department is required.'}
                                    clearError={() => clearErrors('new_job_title_id')}
                                />
                                <Select<EmployeeFormProps>
                                    label='Job Title'
                                    icon={BriefcaseBusiness}
                                    processing={processing || !data?.department_id || data.revision_type !== 'promotion'}
                                    required
                                    defaultValue='Select Job Title'
                                    value={data.new_job_title_id}
                                    customFunc
                                    setCustomFunc={(value) => {
                                        const selectedSalary = appData?.baseSalaries.find(
                                            (bs) => bs.job_title_id === value
                                        );

                                        const baseSalary = Number(selectedSalary?.base_salary ?? 0);

                                        setData((prev) => ({
                                            ...prev,
                                            new_job_title_id: value,
                                            bs_id: selectedSalary?.bs_id ?? '',
                                        }));

                                        clearErrors('new_job_title_id');
                                    }}
                                    name='job_title_id'
                                    options={JOBTITLES_OPTIONS}
                                    error={errors.new_job_title_id}
                                    clearError={() => clearErrors('new_job_title_id')}
                                />
                            </div>

                            <div className={`col-span-2 w-full grid grid-cols-3 gap-3 border border-border rounded-xl p-2`}>
                                <h2 className='text-[18px] font-bold py-2 col-span-3 text-text-secondary'>Salary Increment</h2>
                                <Input
                                    icon={IndianRupee} label='Increment Amount'
                                    value={data?.increment_amount} name='increment_amount' type='number'
                                    onChange={onChangeFunction} placeholder='0' error={errors.increment_amount}
                                    processing={processing || data.revision_type !== 'increment'} required
                                />
                                <Input
                                    icon={Percent}
                                    label='Increment Percentage'
                                    value={data?.increment_perc} name='increment_perc'
                                    type='number' onChange={onChangeFunction} placeholder='0'
                                    error={errors.increment_perc}
                                    processing={processing || data.revision_type !== 'increment'}
                                    required
                                />
                            </div>

                            <TextArea
                                className='col-span-2'
                                label='Remark'
                                id='remark'
                                name='remark'
                                value={data?.remark}
                                onChange={onChangeFunction}
                                error={errors.remark}
                                processing={processing}
                            />
                        </div>

                    </div>
                    <div className='card w-full'>
                        <UpdateChanges data={data} />
                    </div>
                </div>
                <div className='card flex justify-between gap-2 w-full py-3'>
                    <Button icon={ArrowLeft} processing={processing} label='Back' type='button' color='default' onClickFunc={() => router.visit(`/employees/${employee?.emp_id}`)} />
                    <div className='flex w-fit gap-2'>
                        <Button icon={RotateCw} processing={processing} label='Reset' type='button' color='default' onClickFunc={() => { reset() }} />
                        <Button icon={Check} processing={processing} loading={processing} label='Update' type='submit' color='normal' />
                    </div>
                </div>
            </form>

        </div>
    );
};

export default UpdateSalary;
