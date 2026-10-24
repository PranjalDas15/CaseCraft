import PopUpLayout from '@/layouts/PopUpLayout';
import Input from '../ui/FormComponents/Input';
import { useEmployee } from '@/context/EmployeeContext';
import Select from '../ui/FormComponents/Select';
import Date from '../ui/FormComponents/Date';
import Button from '../ui/FormComponents/Button';
import { Check } from 'lucide-react';
import { useForm } from '@inertiajs/react';
import { CURRENCY } from '../../lib/assets';
import Texts from '../ui/FormComponents/Texts';
import { useState } from 'react';

function AddEmployee() {
    const { jobTitles, base_salaries, setIsOpenState } = useEmployee();
    const options = jobTitles.map((job) => ({
        value: job.job_title_id,
        name: job.job_title
    }));

    const { data, setData, post, reset, clearErrors, processing, errors } = useForm({
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        date_of_birth: '',
        job_title_id: '',
        joining_date: '',
        termination_date: '',
        bs_id: '',
        epf_amount: '',
        insurance_amount: '',
        final_salary: '',
        effective_from: '',

    });

    const BASESALARY = Number(base_salaries.find((bs) => bs.job_title_id === data.job_title_id)?.base_salary);

    const mountSalaryDetails = (jobTitleId: string) => {
        const selectedSalary = base_salaries.find(
            (bs) => bs.job_title_id === jobTitleId
        );

        if (!selectedSalary) {
            setData((previousData) => ({
                ...previousData,
                job_title_id: jobTitleId,
                bs_id: '',
                epf_amount: '',
                insurance_amount: '',
                final_salary: '',
            }));
            return;
        }

        const baseSalary = Number(selectedSalary.base_salary);
        const epfAmount = baseSalary * 0.10;
        const insuranceAmount = baseSalary * 0.05;
        const finalCTCAmount = baseSalary * 0.85;

        setData((previousData) => ({
            ...previousData,
            job_title_id: jobTitleId,
            bs_id: selectedSalary.bs_id,
            epf_amount: String(epfAmount),
            insurance_amount: String(insuranceAmount),
            final_salary: String(finalCTCAmount),
        }));

        clearErrors('job_title_id')
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        setData(name as keyof typeof data, value);
        clearErrors(name as keyof typeof data);
    };


    const handleSubmit = (e: React.SubmitEvent<HTMLElement>) => {
        e.preventDefault();
        post('/employees', {
            onSuccess: () => {
                reset();
            }
        });

    }
    const closePopUp = () => {
        setIsOpenState(null);
    }
    return (
        <PopUpLayout closePopUp={closePopUp}>
            <h1 className='text-[30px] font-bold border-b'>Add an Employee</h1>
            <form onSubmit={handleSubmit} className='relative space-y-4 py-2 h-[700px] overflow-y-scroll overflow-x-hidden custom-scrollbar'>
                {/* Personal Details */}
                <div className='space-y-2 border-b pb-4'>
                    <h2 className='font-semibold pb-2'>Personal Details</h2>
                    <div className='grid grid-cols-2 gap-2'>
                        <Input name='first_name' id='first_name' placeholder='Enter First Name' label='First Name' value={data.first_name} error={errors.first_name} processing={processing} onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange(e)} />
                        <Input name='last_name' id='last_name' placeholder='Enter last Name' label='Last Name' value={data.last_name} error={errors.last_name} processing={processing} onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange(e)} />
                        <Input name='email' id='email' placeholder='Enter Email' label='Email' value={data.email} error={errors.email} processing={processing} onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange(e)} />
                        <Input name='phone' id='phone' placeholder='Enter Phone' label='Phone Number' value={data.phone} error={errors.phone} processing={processing} onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange(e)} />
                        <Date id='date_of_birth' name='date_of_birth' label='Date of Birth' value={data.date_of_birth} error={errors.date_of_birth} processing={processing} onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange(e)} />
                    </div>
                </div>
                {/* Employment Details */}
                <div className='space-y-2 border-b pb-4'>
                    <h2 className='font-semibold pb-2'>Employee Details</h2>
                    <div className='grid grid-cols-2 gap-2'>
                        <Select id='job_title_id' name='job_title_id' label='Job Title' options={options} value={data.job_title_id} error={errors.job_title_id} processing={processing} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
                            return (
                                mountSalaryDetails(e.target.value)
                            )
                        }} />
                        <Date id='joining_date' name='joining_date' label='Joining Date' value={data.joining_date} error={errors.joining_date} processing={processing} onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange(e)} />
                        <Date id='termination_date' name='termination_date' label='Termination Date' value={data.termination_date} processing={processing} onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange(e)} />
                    </div>
                </div>
                {/* Salary Details */}
                <div className='space-y-2 border-b pb-4'>
                    <h2 className='font-semibold pb-2'>Salary Details</h2>
                    <div className='grid grid-cols-4 gap-2'>
                        <Texts head='Base Salary Amount' value={BASESALARY} />
                        <Texts head='EPF Amount' value={data.epf_amount} />
                        <Texts head='Insurance Amount' value={data.insurance_amount} />
                        <Texts head='Final CTC Amount' value={data.final_salary} />
                    </div>
                    <Date id='effective_from' name='effective_from' label='Effective From' value={data.effective_from} error={errors.effective_from} onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange(e)} />
                </div>
                {/* Buttons */}
                <div>
                    <Button display={<Check />} processing={processing} />
                </div>
            </form>
        </PopUpLayout>
    )
}

export default AddEmployee